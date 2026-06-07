package com.portal.backend;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class ProjectApplication {

	public static void main(String[] args) {
		SpringApplication.run(ProjectApplication.class, args);
		}
		@Bean
		public CommandLineRunner runner() {
			return args -> {
				System.out.println("\n==================================================");
				System.out.println("🚀 PORTAL DE GAMES - APLICAÇÃO INICIALIZADA!");
				System.out.println("Servidor rodando com sucesso na porta 8080.");
				System.out.println("==================================================\n");
			};
		}
}
