
CREATE DATABASE IF NOT EXISTS db_geekstore;

USE db_geekstore;

CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    categoria VARCHAR(100),
    descricao TEXT,
    marca VARCHAR(100),
    preco DECIMAL(10,2) NOT NULL,
    quantidade INT DEFAULT 0,
    imagem_url VARCHAR(500),
    data_lancamento DATE,
    condicao ENUM('Novo', 'Usado') DEFAULT 'Novo',
    destaque BOOLEAN DEFAULT FALSE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO produtos
(nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque)
VALUES
('Camiseta Minecraft', 'Camisetas', 'Camiseta temática Minecraft.', 'GeekStore', 59.90, 20, 'https://placehold.co/400x500?text=Minecraft', '2025-01-01', 'Novo', TRUE),
('Camiseta Fortnite', 'Camisetas', 'Camiseta temática Fortnite.', 'GeekStore', 59.90, 15, 'https://placehold.co/400x500?text=Fortnite', '2025-01-01', 'Novo', FALSE),
('Moletom Pokémon', 'Moletons', 'Moletom temático Pokémon.', 'GeekStore', 119.90, 10, 'https://placehold.co/400x500?text=Pokemon', '2025-01-01', 'Novo', TRUE),
('Camiseta Super Mario', 'Camisetas', 'Camiseta temática Super Mario.', 'GeekStore', 59.90, 18, 'https://placehold.co/400x500?text=Super+Mario', '2025-01-01', 'Novo', FALSE),
('Camiseta The Last of Us', 'Camisetas', 'Camiseta temática The Last of Us.', 'GeekStore', 69.90, 12, 'https://placehold.co/400x500?text=The+Last+of+Us', '2025-01-01', 'Novo', TRUE),
('Jaqueta Gamer', 'Jaquetas', 'Jaqueta com tema gamer.', 'GeekStore', 159.90, 8, 'https://placehold.co/400x500?text=Jaqueta+Gamer', '2025-01-01', 'Novo', FALSE),
('Camiseta Roblox', 'Camisetas', 'Camiseta temática Roblox.', 'GeekStore', 59.90, 20, 'https://placehold.co/400x500?text=Roblox', '2025-01-01', 'Novo', FALSE),
('Moletom Naruto', 'Moletons', 'Moletom temático Naruto.', 'GeekStore', 119.90, 10, 'https://placehold.co/400x500?text=Naruto', '2025-01-01', 'Novo', TRUE);
