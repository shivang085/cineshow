package com.dbms.cineshow.security.util;


import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import com.dbms.cineshow.security.user.CustomUserDetails;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Component 
public class JwtUtil {

    private String SECRET_KEY = "TaK+HaV^uvCHEFsEVfypW#7g9^k*Z8$V";

    private SecretKey getSigningKey(){
        return Keys.hmacShaKeyFor(SECRET_KEY.getBytes());
    }
    
    public String generateToken(CustomUserDetails userDetails){
        Date now = new Date();
        // Expiration 1 Hour
        Date expiration = new Date(
            now.getTime() + 1 * 60 * 60 * 1000
        );

        return Jwts
            .builder()
            .subject(userDetails.getUsername())
            .claim("userId", userDetails.getUserId())
            .claim("role", userDetails.getRole())
            .issuedAt(now)
            .expiration(expiration)
            .signWith(getSigningKey())
            .compact();

    }
    
    public Claims extractAllClaims(String token){
        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public Integer extractUserId(String token){
        Number userId = (Number) extractAllClaims(token).get("userId");
        return userId.intValue();
    }

    public String extractUsername(String token){
        return extractAllClaims(token).getSubject();
    }

    public String extractRole(String token){
        return extractAllClaims(token).get("role", String.class);
    }

    public Date getExpiration(String token){
        return extractAllClaims(token).getExpiration();
    }


    public boolean isTokenValid(String token, UserDetails userDetails){

        try{

            CustomUserDetails user = (CustomUserDetails) userDetails;
    
            Integer userId = extractUserId(token);
            String username = extractUsername(token);
            String role = extractRole(token);
            Date expiration = getExpiration(token);

            return username.equals(userDetails.getUsername())
                    && userId == user.getUserId()
                    && role.equals(user.getRole())
                    && expiration.after(new Date());
        }
        catch (JwtException | IllegalArgumentException e){
            return false;
        }


    }

}
