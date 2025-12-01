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

@WebServlet("/ManageBooking")
public class ManageBooking extends HttpServlet {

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

			if ("confirm".equals(status)) {

				stm.executeUpdate("UPDATE my_booking SET bookingStatus='confirm' WHERE bookingId=" + carId);
				

			} else if (status.equals("cancel")) {

				stm.execute("delete from my_booking where bookingId = " + carId);

			} else {
				
				ResultSet rs = stm.executeQuery("SELECT * FROM my_booking");

				while (rs.next()) {
					Map<String, Object> booking = new HashMap<String, Object>();

					    booking.put("bookingId", rs.getInt("bookingId"));
		                booking.put("carId", rs.getInt("carId"));
		                booking.put("carName", rs.getString("carName"));
		                booking.put("model", rs.getString("model"));
		                booking.put("location", rs.getString("location"));
		                booking.put("image", rs.getString("carImage"));
		                booking.put("owner", rs.getString("owner"));
		                booking.put("carType", rs.getString("carType"));
		                booking.put("status", rs.getString("bookingStatus"));
		                booking.put("bookedDate", rs.getDate("bookedDate").toString());
		                booking.put("pickupDate", rs.getDate("pickupDate").toString());
		                booking.put("returnDate", rs.getDate("returnDate").toString());
		                booking.put("price", rs.getInt("bookingPrice"));
		                
					allCars.add(booking);

				}
			}

		} catch (Exception e) {
			e.printStackTrace();
		}

		Gson gson = new Gson();
		response.getWriter().print(gson.toJson(allCars));
	}
}
