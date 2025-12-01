package User;

import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.SQLException;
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

@WebServlet("/DisplayCar")
public class DisplayCar extends HttpServlet {

	
	
	 @Override
	    protected void doOptions(HttpServletRequest request, HttpServletResponse response)
	            throws ServletException, IOException {

	        response.setHeader("Access-Control-Allow-Origin", "*");
	        response.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
	        response.setHeader("Access-Control-Allow-Headers", "Content-Type");
	        response.setStatus(HttpServletResponse.SC_OK);
	    }
	 
	@Override
	protected void service(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		
		 response.setHeader("Access-Control-Allow-Origin", "*");
         response.setContentType("application/json");
         
         ArrayList<Map<String, Object>> allCars = new ArrayList<>();
         
         try {
             Class.forName("com.mysql.cj.jdbc.Driver");

             // ✅ Main database that contains users
             Connection mainCon = DriverManager.getConnection(
                     "jdbc:mysql://localhost:3306/car_rent", "root", "root");

             Statement getUsers = mainCon.createStatement();
             ResultSet users = getUsers.executeQuery("SELECT user_names FROM users");

             while (users.next()) {

                 String dbName = users.getString("user_names");

                 Connection userCon = DriverManager.getConnection("jdbc:mysql://localhost:3306/" + dbName, "root", "root");

                 Statement getCars = userCon.createStatement();
                 ResultSet cars = getCars.executeQuery("SELECT * FROM my_car");

                 while (cars.next()) {

                     Map<String, Object> car = new HashMap<>();

                     car.put("carId", cars.getInt("carId"));
                     car.put("status", cars.getString("status"));
                     car.put("carName", cars.getString("carName"));
                     car.put("seater", cars.getString("seater"));
                     car.put("fuelType", cars.getString("feavelType"));
                     car.put("carType", cars.getString("carType"));
                     car.put("location", cars.getString("location"));
                     car.put("model", cars.getString("model"));
                     car.put("image", cars.getString("carImagePath"));
                     car.put("price", cars.getInt("rentPrice"));
                     car.put("owner", cars.getString("database_user"));

                     allCars.add(car);
                 }

                 userCon.close();
             }

             mainCon.close();

         }  catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		} 
         
        
         Gson gson = new Gson();
         response.getWriter().print(gson.toJson(allCars));
         
	}
}
