package controller;

import jakarta.servlet.RequestDispatcher;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import model.Book;
import model.BookManager;

import java.io.IOException;
import java.io.PrintWriter;

/**
 * Servlet implementation class Createservlet
 */
@WebServlet("/Createservlet")
public class Createservlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
       
    /**
     * @see HttpServlet#HttpServlet()
     */
    public Createservlet() {
        super();
        // TODO Auto-generated constructor stub
    }

	/**
	 * @see HttpServlet#doGet(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doGet(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		// TODO Auto-generated method stub
		
	}

	/**
	 * @see HttpServlet#doPost(HttpServletRequest request, HttpServletResponse response)
	 */
	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		// TODO Auto-generated method stub
		response.setContentType("text/html");
		PrintWriter pw = response.getWriter();
		
		int bookid = Integer.parseInt(request.getParameter("T1"));
		String title = request.getParameter("T2");
		double price = Double.parseDouble(request.getParameter("T3"));
		
		try
		{
			Book B = new Book(bookid,title,price);
			BookManager BM = new BookManager();
			String ack = BM.insertBook(B);
			pw.print(ack);
		}
		catch (Exception e) {
			pw.print(e.getMessage());
		}
		RequestDispatcher RD=request.getRequestDispatcher("create.jsp");
		RD.include(request, response);
		
	}

}
