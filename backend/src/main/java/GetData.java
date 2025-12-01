import java.io.*;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

import com.google.gson.JsonObject;

import User.User;
import jakarta.servlet.*;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

@WebServlet("/GetData")
public class GetData extends HttpServlet {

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

        String check = request.getParameter("check");

        try {
            Class.forName("com.mysql.cj.jdbc.Driver");

            Connection con = DriverManager.getConnection(
                    "jdbc:mysql://localhost:3306/car_rent", "root", "root");

            if ("login".equals(check)) {
                login(request, response, con);
            } 
            else if ("signUp".equals(check)) {
                signUp(request, response, con);
            }

            con.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

 
    void signUp(HttpServletRequest request, HttpServletResponse response, Connection con)
            throws IOException {

        String userName = request.getParameter("userName");
        String userPassword = request.getParameter("userPassword");
        String userEmail = request.getParameter("userEmail");

        try {
            PreparedStatement checkStmt = con.prepareStatement(
                "SELECT COUNT(emails) FROM users WHERE emails = ?");
            checkStmt.setString(1, userEmail);

            ResultSet rs = checkStmt.executeQuery();
            rs.next();

            if (rs.getInt(1) == 0) {

                PreparedStatement insertStmt = con.prepareStatement(
                    "INSERT INTO users(user_names, emails, passwords) VALUES (?, ?, ?)");

                insertStmt.setString(1, userName);
                insertStmt.setString(2, userEmail);
                insertStmt.setString(3, userPassword);

                insertStmt.executeUpdate();
                new User(userName);
                response.getWriter().print("{\"status\":\"true\"}");

            } else {
                response.getWriter().print("{\"status\":\"false\"}");
            }

        } catch (SQLException e) {
            e.printStackTrace();
            response.getWriter().print("{\"status\":\"false\"}");
        }
    }

   
    void login(HttpServletRequest request, HttpServletResponse response, Connection con)
            throws SQLException, IOException {

        String userPassword = request.getParameter("userPassword");
        String userEmail = request.getParameter("userEmail");

        PreparedStatement stm = con.prepareStatement(
                "SELECT * FROM users WHERE emails = ? AND passwords = ?");

        stm.setString(1, userEmail);
        stm.setString(2, userPassword);

        ResultSet rs = stm.executeQuery();

        if (rs.next()) {
        	  JsonObject json = new JsonObject();
              json.addProperty("status", true);
              json.addProperty("id", rs.getInt("id"));
              json.addProperty("name", rs.getString("user_names"));
              json.addProperty("email", rs.getString("emails"));
              json.addProperty("userImage", rs.getString("userImage"));

              

              response.getWriter().print(json.toString());
        } else {
            response.getWriter().print("{\"status\":\"false\"}");
        }
    }
}
