package com.portal.backend.config;

import com.portal.backend.domain.entity.Category;
import com.portal.backend.domain.entity.Post;
import com.portal.backend.domain.entity.PostType;
import com.portal.backend.domain.repository.CategoryRepository;
import com.portal.backend.domain.repository.PostRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final PostRepository postRepository;

    // Injeção de dependência via construtor
    public DatabaseSeeder(CategoryRepository categoryRepository, PostRepository postRepository) {
        this.categoryRepository = categoryRepository;
        this.postRepository = postRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Só popula o banco se ele estiver vazio
        if (categoryRepository.count() == 0) {

            // 1. Criando as Categorias bases exigidas no contexto do projeto
            Category retro = Category.builder().name("Retro Game").slug("retro-game").build();
            Category newGame = Category.builder().name("New Game").slug("new-game").build();
            Category esports = Category.builder().name("eSports").slug("esports").build();

            categoryRepository.saveAll(Arrays.asList(retro, newGame, esports));

            // 2. Criando Posts de exemplo (Notícia e Review)
            Post noticia = Post.builder()
                    .title("Anúncio do novo console que promete revolucionar o mercado")
                    .content("O mercado de games acaba de receber a confirmação do novo hardware focado em altíssimo desempenho e realidade virtual nativa...")
                    .imageUrl("https://unsplash.com")
                    .type(PostType.NEWS)
                    .category(newGame)
                    .build();

            Post review = Post.builder()
                    .title("Review: Chrono Trigger ainda é o melhor RPG já feito?")
                    .content("Lançado em 1995, Chrono Trigger desafiou o tempo com sua narrativa impecável, trilha sonora inesquecível e múltiplos finais...")
                    .imageUrl("https://unsplash.com")
                    .type(PostType.REVIEW)
                    .rating(10.0)
                    .pros("História envolvente; Trilha sonora magnífica; Combates dinâmicos.")
                    .cons("Nenhum contra relevante encontrado.")
                    .category(retro)
                    .build();

            postRepository.saveAll(Arrays.asList(noticia, review));

            System.out.println("====== BANCO DE DADOS POPULADO COM SUCESSO! ======");
        }
    }
}
