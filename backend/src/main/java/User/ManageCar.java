package User;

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

@WebServlet("/ManageCar")
public class ManageCar extends HttpServlet {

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
		String status = request.getParameter("action");
		int carId = Integer.parseInt(request.getParameter("carId"));

		System.out.println(status + "  " + carId);

		ArrayList<Map<String, Object>> allCars = new ArrayList<Map<String, Object>>();

		try {
			Class.forName("com.mysql.cj.jdbc.Driver");

			Connection con = DriverManager.getConnection("jdbc:mysql://localhost:3306/" + dataBase, "root", "root");
			Statement stm = con.createStatement();

			if ("status".equals(status)) {

				ResultSet rs = stm.executeQuery("SELECT status FROM my_car WHERE carId=" + carId);
				if (rs.next()) {
					String currentStatus = rs.getString("status");

					String newStatus = currentStatus.equals("available") ? "unavailable" : "available";

					stm.executeUpdate("UPDATE my_car SET status='" + newStatus + "' WHERE carId=" + carId);
				}

			} else if (status.equals("delete")) {

				stm.execute("delete from my_car where carId = " + carId);

			} else {
				
				ResultSet cars = stm.executeQuery("SELECT * FROM my_car");

				while (cars.next()) {
					Map<String, Object> car = new HashMap<String, Object>();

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
			}

		} catch (Exception e) {
			e.printStackTrace();
		}

		Gson gson = new Gson();
		response.getWriter().print(gson.toJson(allCars));
	}
}
