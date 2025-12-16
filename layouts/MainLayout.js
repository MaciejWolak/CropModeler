import NavBar from "../components/header/NavBar.js";
import Footer from "../components/footer/Footer.js";

export default {
  name: "MainLayout",
  components: { NavBar, Footer },
  template: `
    <div class="min-h-screen flex flex-col bg-gray-50">
      <NavBar />
      <main class="flex-grow container mx-auto px-4 py-8">
        <router-view></router-view>
      </main>
      <Footer />
    </div>
  `,
};
