import React from "react";
import "./App.css";
import fraise from "../../hydroponicsru/src/img/fraise.jpg"
import herbearom from "../../hydroponicsru/src/img/herbearom.jpg"
import tomate from "../../hydroponicsru/src/img/tomate.jpg"
import salade from "../../hydroponicsru/src/img/salade.jpeg"
import poivrons from "../../hydroponicsru/src/img/poivrons.jpeg"
import basilic from "../../hydroponicsru/src/img/basilic.jpeg"

function App() {
  return (
    <div className="app">
   
      <header className="header">
        <div className="logo">ГидроЛайф</div>
        <nav>
          <a href="#about">О нас</a>
          <a href="#how">Как это работает</a>
          <a href="#plants">Что выращивать</a>
          <a href="#app">Мобильное приложение</a>
          <a href="#contact" className="btn-cta">Подписаться</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1>Свежие овощи у вас дома круглый год</h1>
          <p>Компактные гидропонные системы для небольших квартир</p>
          <button className="btn">Узнать больше</button>
        </div>
      </section>

      <div className="wave"></div>

      <section id="about" className="section section-blue">
        <h2>Почему стоит выбрать гидропонику?</h2>
        <div className="stats">
          <div className="stat">
            <h3>💧 90%</h3>
            <p>экономии воды</p>
          </div>
          <div className="stat">
            <h3>🌍 100%</h3>
            <p>без пестицидов</p>
          </div>
          <div className="stat">
            <h3>⏱️ 30%</h3>
            <p>более быстрый рост</p>
          </div>
          <div className="stat">
            <h3>🏠 Компактно</h3>
            <p>идеально для маленьких помещений</p>
          </div>
        </div>
        <p>
          Нет сада? Мало места? С нашей системой вы можете выращивать свежие и экологичные продукты прямо на подоконнике.
        </p>
      </section>

      <div className="wave"></div>

 
      <section id="principle" className="section section-green">
        <h2>Принцип гидропоники</h2>
        <p>
          Гидропоника — это метод выращивания растений без почвы.
          Корни погружены в питательный раствор, что обеспечивает быстрый, чистый и эффективный рост.
        </p>
        <div className="principle-cards">
          <div className="principle-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6Y-nneTdSq48WGiwBFUssyUQRF14usc4agw&s" alt="Система для подоконника" />
            <h3>🌱 Система для подоконника</h3>
          </div>
          <div className="principle-card">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_u1dp8Kib9MeYE0i8ytKuluBygaIkk1lI7w&s" alt="Компактная вертикальная ферма" />
            <h3>🌿 Компактная вертикальная ферма</h3>
          </div>
          <div className="principle-card">
            <img src="https://www.growland.fr/media/image/product/8758/lg/garden-highpro-probox-propagator-l-60x40x200cm.webp" alt="Мини-теплица" />
            <h3>💡 Мини-теплица для гидропоники</h3>
          </div>
        </div>
      </section>

      <div className="wave"></div>

     
      <section id="how" className="section section-blue">
        <h2>Как это работает</h2>
        <div className="cards">
          <div className="card">
            <img src="https://img.icons8.com/color/96/water.png" alt="Вода" />
            <h3>1. Добавьте воду</h3>
            <p>
              Наполните резервуар водой с питательными веществами.
              Это основа роста растений.
            </p>
          </div>
          <div className="card">
            <img src="https://img.icons8.com/color/96/seed-of-life.png" alt="Семена" />
            <h3>2. Посадите семена</h3>
            <p>
              Разместите семена или молодые растения в специальные держатели.
              Корни будут развиваться прямо в питательном растворе.
            </p>
          </div>
          <div className="card">
            <img src="https://img.icons8.com/color/96/salad.png" alt="Урожай" />
            <h3>3. Соберите урожай</h3>
            <p>
              Наслаждайтесь свежими, здоровыми и экологичными овощами круглый год прямо у себя дома.
            </p>
          </div>
        </div>
      </section>

      <div className="wave"></div>

 
      <section id="plants" className="section plants">
        <h2>Что можно выращивать?</h2>
        <div className="plants-slider">
          <div className="plants-track">
            <div className="plant-card">
              <img src={salade} alt="Салат" />
              <p>Салат</p>
            </div>
            <div className="plant-card">
              <img src={fraise} alt="Клубника" />
              <p>Клубника</p>
            </div>
            <div className="plant-card">
              <img src={tomate} alt="Помидоры черри" />
              <p>Помидоры черри</p>
            </div>
            <div className="plant-card">
              <img src={basilic} alt="Базилик" />
              <p>Базилик</p>
            </div>
            <div className="plant-card">
              <img src={poivrons} alt="Перец" />
              <p>Перец</p>
            </div>
            <div className="plant-card">
              <img src={herbearom} alt="Ароматные травы" />
              <p>Ароматные травы</p>
            </div>
          </div>
        </div>
      </section>

      <div className="wave"></div>

   
      <section id="app" className="section app">
        <h2>Приложение HydroHome — скоро</h2>
        <p>
          Следите за ростом ваших растений с помощью нашего мобильного приложения. В нем вы найдете:
        </p>
        <ul>
          <li>📊 Панель управления ростом и питанием</li>
          <li>🪴 3D-модель вашей гидропонной установки</li>
          <li>🔔 Напоминания о поливе и питательных веществах</li>
          <li>🌱 Персональные советы для каждой культуры</li>
        </ul>
        <h2>Скоро можно будет скачать приложение</h2>
        <p>Скоро доступно на всех мобильных платформах.</p>
        <div className="store-buttons">
          <a href="#">
            <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" />
          </a>
          <a href="#">
            <img src="https://www.digitalcitizen.life/wp-content/uploads/2020/01/google_play.png" alt="Google Play" />
          </a>
        </div>
        <div className="phone-mockup">
          <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80" alt="HydroHome App" />
        </div>
        <button className="btn_app">Скоро доступно</button>
      </section>

  
      <section id="contact" className="section contact">
        <h2>Подписаться на новости</h2>
        <form>
          <input type="email" placeholder="Ваш email" />
          <button type="submit">Подписаться</button>
        </form>
      </section>


      <footer className="footer">
        <p>© 2025 HydroHome. Все права защищены.</p>
      </footer>
    </div>
  );
}

export default App;