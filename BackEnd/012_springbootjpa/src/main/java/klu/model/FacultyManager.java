package klu.model;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import klu.repository.FacultyRepository;

@Service
public class FacultyManager {
	@Autowired
	FacultyRepository FR;
	
	//INSERT Operation
	public String insertData(Faculty F) throws Exception {
		FR.save(F); //INSERT
		return "New Faculty data has been added";
	}
	
	//READ Operation
	public List<Faculty> readData() throws Exception {
		return FR.findAll();
	}
	
	//READ BY ID
	public Faculty readById(Long fid) throws Exception
	{
		return FR.findById(fid).get();
	}

	//UPDATE OPERATION
	  public String updateData(Faculty F)throws Exception
	  {
	    Faculty temp = FR.findById(F.getFid()).get();
	    temp.setFname(F.getFname());
	    temp.setDept(F.getDept());
	    FR.save(temp);
	    return "Faculty data has been updated";
	  }

	//DELETE OPERATION
	  public String deleteData(Long id)throws Exception
	  {
	    Faculty temp = FR.findById(id).get();
	    FR.delete(temp);
	    return "Faculty data has been deleted";
	  }
}
