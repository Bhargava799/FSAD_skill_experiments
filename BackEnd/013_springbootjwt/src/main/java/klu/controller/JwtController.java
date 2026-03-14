package klu.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import klu.model.JwtManager;

@RestController
@RequestMapping("jwt")
public class JwtController {
	
	@Autowired
	JwtManager JM;
	
	@GetMapping("generate/{username}")
	public String generate(@PathVariable("username") String username) {
		try {
			return JM.generateJWT(username);
		}
		catch (Exception e) {
			e.getMessage();
		}
	}
}
