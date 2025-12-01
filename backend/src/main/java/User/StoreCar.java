package User;

import java.io.IOException;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

import com.google.gson.Gson;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.MultipartConfig;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.Part;

@WebServlet("/StoreCar")
@MultipartConfig(
    fileSizeThreshold = 1024 * 1024,
    maxFileSize = 1024 * 1024 * 5,
    maxRequestSize = 1024 * 1024 * 10
)
public class StoreCar extends HttpServlet {

    @Override
    protected void doOptions(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setHeader("Access-Control-Allow-Origin", "*");
        response.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type");
        response.setStatus(HttpServletResponse.SC_OK);
    }

    @Override
    protected void service(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setHeader("Access-Control-Allow-Origin", "*");
        response.setContentType("application/json");

        Map<String, Object> jsonResponse = new HashMap<>();
        int generatedId = -1;

        try {
            String carName = request.getParameter("carName");
            String modelName = request.getParameter("model");
            String carType = request.getParameter("carType");
            String seater = request.getParameter("seater");
            String fuelType = request.getParameter("fuelType");
            String location = request.getParameter("location");
            String price = request.getParameter("price");
            String databaseUser = request.getParameter("databaseUser");

            Part imagePart = request.getPart("image");
            String fileName = Paths.get(imagePart.getSubmittedFileName()).getFileName().toString();

            String uploadPath = "D:/car-rent/public/images/";
            imagePart.write(uploadPath + "/" + fileName);

            String imagePathForDB = "/images/" + fileName;

            Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/" + databaseUser,
                "root",
                "root"
            );

            PreparedStatement ps = con.prepareStatement(
                "INSERT INTO my_car (status, carName, seater, feavelType, carType, location, model, carImagePath, rentPrice, database_user) "+
                "VALUES (?,?,?,?,?,?,?,?,?,?)",
                Statement.RETURN_GENERATED_KEYS
            );

            ps.setString(1, "available");
            ps.setString(2, carName);
            ps.setString(3, seater);
            ps.setString(4, fuelType);
            ps.setString(5, carType);
            ps.setString(6, location);
            ps.setString(7, modelName);
            ps.setString(8, imagePathForDB);
            ps.setInt(9, Integer.parseInt(price));
            ps.setString(10, databaseUser);

            ps.executeUpdate();

            ResultSet rs = ps.getGeneratedKeys();
            if (rs.next()) generatedId = rs.getInt(1);

            jsonResponse.put("carId", generatedId);
            jsonResponse.put("status", "available");
            jsonResponse.put("carName", carName);
            jsonResponse.put("model", modelName);
            jsonResponse.put("carType", carType);
            jsonResponse.put("seater", seater);
            jsonResponse.put("fuelType", fuelType);
            jsonResponse.put("location", location);
            jsonResponse.put("price", price);
            jsonResponse.put("image", imagePathForDB);
            jsonResponse.put("owner", databaseUser);

            con.close();

        } catch (Exception e) {
            jsonResponse.put("error", e.getMessage());
        }

        response.getWriter().print(new Gson().toJson(jsonResponse));
    }
}

 
    