import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class SubscriptionServlet extends HttpServlet {

    public void doPost(HttpServletRequest req,
                       HttpServletResponse res)
            throws IOException {

        res.setContentType("text/html");

        PrintWriter out = res.getWriter();

        String name = req.getParameter("username");
        String plan = req.getParameter("plan");

        int amount = 0;

        if(plan.equals("Basic")){
            amount = 500;
        }
        else if(plan.equals("Standard")){
            amount = 1000;
        }
        else if(plan.equals("Premium")){
            amount = 1500;
        }

        out.println("<h2>Welcome " + name + "</h2>");
        out.println("<h2>Selected Plan: " + plan + "</h2>");
        out.println("<h2>Subscription Amount: Rs." + amount + "</h2>");
	out.println("<p>&copy; 24071A05G9-WAD-EXTERNAL.</p>");
    }
}