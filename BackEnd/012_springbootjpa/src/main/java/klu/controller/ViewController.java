package klu.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
//import org.springframework.web.bind.annotation.RequestMapping;

@Controller
public class ViewController {
	//@RequestMapping("/")   it will also work but GetMapping is recommended
	@GetMapping("/")
	public String index() {
		return "index.html";
	}
}
