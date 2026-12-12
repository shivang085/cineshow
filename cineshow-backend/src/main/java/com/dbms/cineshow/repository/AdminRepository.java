package com.dbms.cineshow.repository;

import java.sql.Statement;
import java.sql.PreparedStatement;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import com.dbms.cineshow.jdbcModels.TheatreRecord;
import com.dbms.cineshow.jpaModels.Admin;

@Repository 
public class AdminRepository {
    
    @Autowired 
    private JdbcTemplate jdbcTemplate;

    public Admin findAdminByEmail(String email){
        String sql = """
            SELECT *
            FROM Admin
            WHERE Email = ?
        """;

        List<Admin> admins = jdbcTemplate.query(
            sql,
            new BeanPropertyRowMapper<>(Admin.class),
            email
        );

        return admins.isEmpty() ? null : admins.get(0);
    }

    public Admin save(Admin admin){
        String sql = """
            INSERT INTO Admin (FirstName, MiddleName, LastName, 
            Role, Password, Email)
            VALUES (?, ?, ?, ?, ?, ?)
        """;

        KeyHolder keyHolder = new GeneratedKeyHolder();

        jdbcTemplate.update(connection -> {
            PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, admin.getFirstName());
            ps.setString(2, admin.getMiddleName());
            ps.setString(3, admin.getLastName());
            ps.setString(4, admin.getRole());
            ps.setString(5, admin.getPassword());
            ps.setString(6, admin.getEmail());
            return ps;
        }, keyHolder);

        if(keyHolder.getKey()!=null){
            admin.setAdminId(keyHolder.getKey().intValue());
        }

        return admin;
    }

    // Admin Management Methods
}
