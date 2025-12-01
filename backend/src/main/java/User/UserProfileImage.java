package User;

import java.io.IOException;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

import com.google.gson.Gson;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.MultipartConfig;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.Part;

@WebServlet("/UserProfileImage")
@MultipartConfig(
    fileSizeThreshold = 1024 * 1024,
    maxFileSize = 1024 * 1024 * 5,
    maxRequestSize = 1024 * 1024 * 10
)
public class UserProfileImage extends HttpServlet {

    @Override
    protected void service(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setHeader("Access-Control-Allow-Origin", "*");
        response.setContentType("application/json");

        String userName = request.getParameter("userName");
        String userId = request.getParameter("userId");

        System.out.println(userName+userId);
        Part imagePart = request.getPart("image");
        String fileName = Paths.get(imagePart.getSubmittedFileName()).getFileName().toString();

        String uploadPath = "D:/car-rent/public/images/userImage/";

        java.io.File folder = new java.io.File(uploadPath);
        if (!folder.exists()) {
            folder.mkdirs();
        }

        imagePart.write(uploadPath + fileName);

        String imagePathForDB = "/images/userImage/" + fileName;

        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            Connection con = DriverManager.getConnection(
                    "jdbc:mysql://localhost:3306/car_rent", "root", "root");

            String sql = "UPDATE users SET userImage = ? WHERE user_names = ? AND id = ?";
            PreparedStatement ps = con.prepareStatement(sql);

            ps.setString(1, imagePathForDB);
            ps.setString(2, userName);
            ps.setInt(3, Integer.parseInt(userId));

            ps.executeUpdate();

            con.close();

        } catch (Exception e) {
            e.printStackTrace();
        }

        Gson gson = new Gson();
        response.getWriter().print(gson.toJson(imagePathForDB));
    }
}
