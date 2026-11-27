package com.coforge.frs.dto;

public class LoginInfo {
	
	private String email;
	
	private String password;
	
	

	public LoginInfo() {
		super();
	
	}

	public LoginInfo(String email, String password) {
		super();
		this.email = email;
		this.password = password;
	}




	public String getEmail() {
		return email;
	}

	public String getPassword() {
		return password;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	@Override
	public String toString() {
		return "LoginInfo [email=" + email + ", password=" + password + "]";
	}

	
	
	

}
