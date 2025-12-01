package User;

import User.User;
import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

import com.google.gson.Gson;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/MyBooking")
public class MyBooking extends HttpServlet {

    @Override
    protected void doOptions(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setHeader("Access-Control-Allow-Origin", "*");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type");
        response.setStatus(HttpServletResponse.SC_OK);
    }

    @Override
    protected void service(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        response.setHeader("Access-Control-Allow-Origin", "*");
        response.setContentType("application/json");

        String dataBase = request.getParameter("dataBaseUser");
        ArrayList<Map<String, Object>> allBookings = new ArrayList<>();

        try {
            Class.forName("com.mysql.cj.jdbc.Driver");

            // ✅ Change DB name if required
            Connection con = DriverManager.getConnection(
                    "jdbc:mysql://localhost:3306/"+dataBase, "root", "root");

            Statement stmt = con.createStatement();
            ResultSet rs = stmt.executeQuery("SELECT * FROM my_booking");

            while (rs.next()) {

                Map<String, Object> booking = new HashMap<>();

                booking.put("bookingId", rs.getInt("bookingId"));
                booking.put("carId", rs.getInt("carId"));
                booking.put("carName", rs.getString("carName"));
                booking.put("model", rs.getString("model"));
                booking.put("location", rs.getString("location"));
                booking.put("image", rs.getString("carImage"));
                booking.put("owner", rs.getString("owner"));
                booking.put("status", rs.getString("bookingStatus"));
                booking.put("bookedDate", rs.getDate("bookedDate").toString());
                booking.put("pickupDate", rs.getDate("pickupDate").toString());
                booking.put("returnDate", rs.getDate("returnDate").toString());
                booking.put("price", rs.getInt("bookingPrice"));
                booking.put("dataBase", dataBase);


                allBookings.add(booking);
            }

            con.close();

        } catch (Exception e) {
            e.printStackTrace();
        }

        // ✅ Convert ArrayList to JSON and send to React
        Gson gson = new Gson();
        response.getWriter().print(gson.toJson(allBookings));
    }
}
