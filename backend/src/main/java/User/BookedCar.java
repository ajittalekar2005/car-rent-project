package User;
import java.io.*;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.HashMap;
import java.util.Map;

import jakarta.servlet.*;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import com.google.gson.Gson;
import com.google.gson.JsonObject;

@WebServlet("/BookedCar")
public class BookedCar extends HttpServlet {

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

        String carId = request.getParameter("carId");
        String status = request.getParameter("status");
        String carName = request.getParameter("carName");
        String model = request.getParameter("model");
        String location = request.getParameter("location");
        String price = request.getParameter("price");
        String bookedDate = request.getParameter("bookedDate");
        String image = request.getParameter("image");
        String owner = request.getParameter("owner");
        String carType = request.getParameter("carType");
        String dataBase = request.getParameter("dataBase");
        String pickupDate = request.getParameter("pickupDate");
        String returnDate = request.getParameter("returnDate");

        System.out.println("======= BOOKING DATA RECEIVED =======");
        System.out.println("Car ID       : " + carId);
        System.out.println("Status       : " + status);
        System.out.println("Car Name     : " + carName);
        System.out.println("Model        : " + model);
        System.out.println("Location     : " + location);
        System.out.println("Price        : " + price);
        System.out.println("Booked Date  : " + bookedDate);
        System.out.println("Image Path   : " + image);
        System.out.println("Owner        : " + owner);
        System.out.println("Data Base        : " + dataBase);
        System.out.println("Pickup Date  : " + pickupDate);
        System.out.println("Return Date  : " + returnDate);
        System.out.println("=====================================");
        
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


            PreparedStatement ps = con.prepareStatement(
                    "INSERT INTO my_booking (carId, carName, carType, model, location, carImage, owner, bookingStatus, bookedDate, pickupDate, returnDate, bookingPrice) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                    Statement.RETURN_GENERATED_KEYS
                );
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
            
            int generatedId = -1;;

            ResultSet rs = ps.getGeneratedKeys();
            if (rs.next()) generatedId = rs.getInt(1);
            
            booking.put("bookingId", generatedId);
            booking.put("carId", carId);
            booking.put("carName", carName);
            booking.put("model", model);
            booking.put("location", location);
            booking.put("image", image);
            booking.put("owner", owner);
            booking.put("status", "pending");
            booking.put("bookedDate", bookedDate);
            booking.put("pickupDate", pickupDate);
            booking.put("returnDate", returnDate);
            booking.put("price", price);
            booking.put("dataBase", dataBase);

            
            con.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
        
       
        
        response.getWriter().print(new Gson().toJson(booking));
    }
    
}