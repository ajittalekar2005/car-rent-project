package User;

import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.HashMap;
import java.util.Map;

import com.google.gson.Gson;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/DashBordDetalis")
public class DashBordDetalis extends HttpServlet {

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
        Map<String, Integer> dashboardData = new HashMap<>();

        try {
            Class.forName("com.mysql.cj.jdbc.Driver");

            try (
                Connection con = DriverManager.getConnection(
                        "jdbc:mysql://localhost:3306/" + dataBase, "root", "root");
                Statement stm = con.createStatement()
            ) {

                String sql =
                    "SELECT " +
                    "(SELECT COUNT(*) FROM my_car) AS totalCar, " +
                    "(SELECT COUNT(*) FROM my_booking) AS totalBooking, " +
                    "(SELECT COUNT(*) FROM my_booking WHERE bookingStatus='confirm') AS confirmedBooking, " +
                    "(SELECT COUNT(*) FROM my_booking WHERE bookingStatus='pending') AS pendingBooking";

                ResultSet rs = stm.executeQuery(sql);

                if (rs.next()) {
                    dashboardData.put("totalCar", rs.getInt("totalCar"));
                    dashboardData.put("totalBooking", rs.getInt("totalBooking"));
                    dashboardData.put("confirmedBooking", rs.getInt("confirmedBooking"));
                    dashboardData.put("pendingBooking", rs.getInt("pendingBooking"));
                }
                
            }
            
            

        } catch (Exception e) {
            e.printStackTrace();
        }

        Gson gson = new Gson();
        response.getWriter().print(gson.toJson(dashboardData));
    }
}
