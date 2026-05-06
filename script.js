-- Apaga se já existir (evita erro)
DROP DATABASE IF EXISTS NomesBebes;

-- Cria o banco
CREATE DATABASE NomesBebes;
USE NomesBebes;

-- =========================
-- TABELA DE CATEGORIAS
-- =========================
CREATE TABLE Categorias (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL
);

-- =========================
-- TABELA DE NOMES
-- =========================
CREATE TABLE Nomes (
    id_nome INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL,
    genero ENUM('Masculino','Feminino','Unissex') NOT NULL,
    significado VARCHAR(255),
    origem VARCHAR(50),
    id_categoria INT,
    FOREIGN KEY (id_categoria) REFERENCES Categorias(id_categoria)
);

-- =========================
-- INSERINDO CATEGORIAS
-- =========================
INSERT INTO Categorias (nome) VALUES
('Biblico'),
('Moderno'),
('Internacional'),
('Classico');

-- =========================
-- INSERINDO NOMES
-- =========================
INSERT INTO Nomes (nome, genero, significado, origem, id_categoria) VALUES
('Miguel','Masculino','Quem é como Deus','Hebraico',1),
('Arthur','Masculino','Nobre e corajoso','Celta',4),
('Heitor','Masculino','Defensor','Grego',4),
('Theo','Masculino','Deus','Grego',2),
('Noah','Masculino','Descanso','Hebraico',3),
('Davi','Masculino','Amado','Hebraico',1),
('Lorenzo','Masculino','Natural de Laurento','Italiano',3),
('Gabriel','Masculino','Homem de Deus','Hebraico',1),
('Samuel','Masculino','Ouvido por Deus','Hebraico',1),
('Enzo','Masculino','Senhor do lar','Italiano',2),

('Helena','Feminino','Luz brilhante','Grego',4),
('Valentina','Feminino','Forte e valente','Latim',2),
('Alice','Feminino','Nobre','Germânico',4),
('Laura','Feminino','Vitoriosa','Latim',4),
('Manuela','Feminino','Deus está conosco','Hebraico',1),
('Sophia','Feminino','Sabedoria','Grego',3),
('Isabella','Feminino','Consagrada a Deus','Hebraico',3),
('Heloisa','Feminino','Saudável','Germânico',4),
('Aurora','Feminino','Amanhecer','Latim',2),
('Liz','Feminino','Deus é abundância','Hebraico',2),

('Alex','Unissex','Defensor da humanidade','Grego',3),
('Noa','Unissex','Movimento','Hebraico',3),
('Luca','Unissex','Luminoso','Italiano',3),
('Kai','Unissex','Mar','Havaiano',3),
('Ariel','Unissex','Leão de Deus','Hebraico',1);