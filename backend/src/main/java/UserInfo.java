import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/UserInfo")
public class UserInfo extends HttpServlet {

	@Override
	protected void doGet(HttpServletRequest request, HttpServletResponse response)
	        throws IOException {

	    response.setContentType("text/plain");
	    response.getWriter().println("UserInfo Servlet Working!");
	}

    @Override
    protected void service(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
    	
        response.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
        response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type");
        response.setContentType("application/json");

        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            response.setStatus(HttpServletResponse.SC_OK);
            return;
        }

        String check = request.getParameter("check");
        PrintWriter out = response.getWriter();
         out.print("Hello");

        try (Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/car_rent", "root", "root")) {

            if ("login".equals(check)) {
                login(request, response, con);
            } else if ("signUp".equals(check)) {
                signUp(request, response, con);
            }

        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    void signUp(HttpServletRequest request, HttpServletResponse response, Connection con)
            throws IOException {

        response.setContentType("application/json");

        String userName = request.getParameter("userName");
        String userPassword = request.getParameter("userPassword");
        String userEmail = request.getParameter("userEmail");

        try {
            PreparedStatement checkStmt = con.prepareStatement(
                    "SELECT COUNT(emails) FROM users WHERE emails = ?");
            checkStmt.setString(1, userEmail);

            PreparedStatement insertStmt = con.prepareStatement(
                    "INSERT INTO users(user_names, emails, passwords) VALUES (?, ?, ?)");
            insertStmt.setString(1, userName);
            insertStmt.setString(2, userEmail);
            insertStmt.setString(3, userPassword);

            ResultSet rs = checkStmt.executeQuery();
            rs.next();

            if (rs.getInt(1) == 0) {
                insertStmt.execute();
                response.getWriter().print("{\"status\": \"true\"}");
            } else {
                response.getWriter().print("{\"status\": \"false\"}");
            }

        } catch (java.sql.SQLIntegrityConstraintViolationException e) {
            response.getWriter().print("{\"status\": \"false\"}");
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }


    void login(HttpServletRequest request, HttpServletResponse response, Connection con)
            throws SQLException, IOException {

        response.setContentType("application/json");

        String userPassword = request.getParameter("userPassword");
        String userEmail = request.getParameter("userEmail");

        PreparedStatement stm = con.prepareStatement(
                "SELECT * FROM users WHERE emails = ? AND passwords = ?");
        stm.setString(1, userEmail);
        stm.setString(2, userPassword);

        ResultSet userPresency = stm.executeQuery();

        if (userPresency.next()) {
            response.getWriter().print("{\"status\": \"true\"}");
        } else {
            response.getWriter().print("{\"status\": \"false\"}");
        }
    }
}
