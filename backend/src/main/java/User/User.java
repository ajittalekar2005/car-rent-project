package User;

import java.io.IOException;
import java.nio.file.Paths;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.sql.Statement;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.Part;

public class User {

    Connection con;
    Statement stm;
    String databaseUser;
    String userFolder;
    public User(String userName) throws SQLException {

        con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306",
                "root",
                "root"
        );

        stm = con.createStatement();

        String sql = "CREATE DATABASE " + userName;
        stm.execute(sql);

       
        con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/" + userName,
                "root",
                "root"
        );

        stm = con.createStatement();
        this.databaseUser = userName;

        my_tables();
    }

    public void my_tables() throws SQLException {

        String my_Cars = "CREATE TABLE my_Car (" +
                "carId INT AUTO_INCREMENT PRIMARY KEY," +
                "status VARCHAR(20)," +
                "carName VARCHAR(50)," +
                "seater VARCHAR(20)," +
                "feavelType VARCHAR(20)," +
                "carType VARCHAR(20)," +
                "location VARCHAR(50)," +
                "model VARCHAR(20)," +
                "carImagePath VARCHAR(255)," +
                "rentPrice INT," +
                "database_user VARCHAR(20)" +
                ")";

        stm.execute(my_Cars);

        String my_Booking = 
                "CREATE TABLE my_booking (" +
                " bookingId INT AUTO_INCREMENT PRIMARY KEY," +
                " carId INT NOT NULL," +
                " carName VARCHAR(20)," +
                " carType VARCHAR(20)," +   // ✅ newly added field
                " model VARCHAR(10)," +
                " location VARCHAR(30)," +
                " carImage VARCHAR(50)," +
                " owner VARCHAR(50)," +
                " bookingStatus VARCHAR(15)," +
                " bookedDate DATE NOT NULL," +
                " pickupDate DATE NOT NULL," +
                " returnDate DATE NOT NULL," +
                " bookingPrice INT NOT NULL" +
                ");";



        stm.execute(my_Booking);

        String dashboard_status = "CREATE TABLE dashboard_status (" +
                "total_car INT," +
                "total_booking INT," +
                "pending_booking INT," +
                "confirmed_booking INT," +
                "revenue INT" +
                ")";

        stm.execute(dashboard_status);

        String recent_booking = "CREATE TABLE recent_booking (" +
                "bookingId INT AUTO_INCREMENT PRIMARY KEY," +
                "carId INT," +
                "carDatabase VARCHAR(50)," +
                "bookedDate DATE," +
                "bookingStatus VARCHAR(20)," +
                "bookingPrice INT" +
                ")";

        // ✅ YOU FORGOT THIS LINE EARLIER
        stm.execute(recent_booking);
        
        System.out.println("All table created");
    }
}

































