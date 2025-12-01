import java.sql.Connection;
import java.sql.DriverManager;

class Test {
	public static void main(String[] args) {
		try {
			
			Class.forName("com.mysql.cj.jdbc.Driver");  // Force driver load

			Connection con = DriverManager.getConnection(
			    "jdbc:mysql://localhost:3306/car_rent",
			    "root",
			    "root"
			);
			System.out.println("Connected Successfully ✅");

		} catch (Exception e) {
			// TODO: handle exception
			e.printStackTrace();
		}
	}
}