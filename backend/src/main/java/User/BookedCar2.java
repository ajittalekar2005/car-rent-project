package User;

import java.io.IOException;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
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

@WebServlet("/BookedCar2")
@MultipartConfig(
    fileSizeThreshold = 1024 * 1024,
    maxFileSize = 1024 * 1024 * 5,
    maxRequestSize = 1024 * 1024 * 10
)
public class BookedCar2 extends HttpServlet {

    @Override
    protected void service(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException { 
    	response.setHeader("Access-Control-Allow-Origin", "*");
        response.setContentType("application/json");

        String carId = request.getParameter("carId");
        String status = request.getParameter("status");
        String carName = request.getParameter("carName");
        String model = request.getParameter("model");
        String location = request.getParameter("location");
        String price = request.getParameter("prise");
        String bookedDate = request.getParameter("bookedDate");
        String image = request.getParameter("image");
        String owner = request.getParameter("owner");
        String carType = request.getParameter("carType");
        String dataBase = request.getParameter("dataBase");
        String pickupDate = request.getParameter("pickupDate");
        String returnDate = request.getParameter("returnDate");

//        System.out.println("======= BOOKING DATA RECEIVED =======");
//        System.out.println("Car ID       : " + carId);
//        System.out.println("Status       : " + status);
//        System.out.println("Car Name     : " + carName);
//        System.out.println("Model        : " + model);
//        System.out.println("Location     : " + location);
//        System.out.println("Price        : " + price);
//        System.out.println("Booked Date  : " + bookedDate);
//        System.out.println("Image Path   : " + image);
//        System.out.println("Owner        : " + owner);
//        System.out.println("Data Base        : " + dataBase);
//        System.out.println("Pickup Date  : " + pickupDate);
//        System.out.println("Return Date  : " + returnDate);
//        System.out.println("=====================================");
        Map<String, Object> booking = new HashMap<String, Object>();
        
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");

            Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/" + dataBase,
                "root",
                "root"
            );

            String sql = "INSERT INTO my_booking " +
                    "(carId, carName, carType, model, location, carImage, owner, bookingStatus, bookedDate, pickupDate, returnDate, bookingPrice) " +
                    "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";


            PreparedStatement ps = con.prepareStatement(sql);

            ps.setInt(1, Integer.parseInt(carId));
            ps.setString(2, carName);
            ps.setString(3, carType);          // ✅ NEW FIELD
            ps.setString(4, model);
            ps.setString(5, location);
            ps.setString(6, image);
            ps.setString(7, owner);
            ps.setString(8, "pending");        // bookingStatus
            ps.setDate(9, java.sql.Date.valueOf(bookedDate));
            ps.setDate(10, java.sql.Date.valueOf(pickupDate));
            ps.setDate(11, java.sql.Date.valueOf(returnDate));
            ps.setInt(12, Integer.parseInt(price));

            ps.executeUpdate();


            System.out.println("✅ Booking stored successfully");

            con.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
}
}
