module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Quotes', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      text: {
        type: Sequelize.STRING,
        allowNull: false
      }
    });

    await queryInterface.bulkInsert('Quotes', [
      { text: "Hoy será un día espectacular 🌟" },
      { text: "Tu potencial es infinito 💪" },
      { text: "Cada logro comienza con el intento 🚀" },
      { text: "Los retos son oportunidades disfrazadas 💡" },
      { text: "Tu actitud determina tu dirección 🧭" },
      { text: "El éxito es la suma de pequeños esfuerzos 📈" },
      { text: "Cree en ti mismo y todo será posible 🌈" },
      { text: "La perseverancia siempre triunfa 🏆" },
      { text: "Cada día es una nueva oportunidad 🌱" },
      { text: "Tu sonrisa puede cambiar el mundo 😊" }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Quotes');
  }
};
