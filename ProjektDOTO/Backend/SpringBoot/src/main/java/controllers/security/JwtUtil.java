package controllers.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import lombok.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

import static java.security.KeyRep.Type.SECRET;

@Component
public class JwtUtil {

    private String secret = "9a8b7c6d5e4f3g2h1i0j9a8b7c6d5e4f3g2h1i0j9a8b7c6d5e4f3g2h1i0j";

    // Ustaw czas ważności tokenu na 1 godzinę (3600000 ms)
    private final long expiration = 3600000;

    private Key secretKeyForHS256() {
        return Keys.hmacShaKeyFor(secret.getBytes());
    }

    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    public Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    public Claims extractAllClaims(String token) {
        try {
            // Utwórz instancję JwtParser z kluczem tajnym
            JwtParser parser = Jwts.parser().setSigningKey(secretKeyForHS256()).build();

            // Sparsuj token i wyciągnij dane
            return parser.parseClaimsJws(token).getBody();
        } catch (ExpiredJwtException e) {
            System.out.println("Token wygasł.");
        } catch (MalformedJwtException e) {
            System.out.println("Nieprawidłowy token.");
        }
        return null;
    }

    public String generateToken(UserDetails userDetails) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("roles", userDetails.getAuthorities().iterator().next().getAuthority()); // Zmieniona linia
        return createToken(claims, userDetails.getUsername());
    }

    private String createToken(Map<String, Object> claims, String subject) {
        return Jwts.builder()
                .setClaims(claims)
                .setSubject(subject)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + expiration))
                .signWith(SignatureAlgorithm.HS256, secretKeyForHS256())
                .compact();
    }

    public boolean validateToken(String token, UserDetails userDetails) {
        final String username = extractUsername(token);
        return (username.equals(userDetails.getUsername()) && !isTokenExpired(token));
    }

    private boolean isTokenExpired(String token) {
        final Date expiration = extractExpiration(token);
        return expiration.before(new Date());
    }
}
