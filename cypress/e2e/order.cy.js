describe("Order Page", () => {
  it("Küçük + Normal Hamur + 5 malzeme seçildiğinde fiyat 60₺ olur", () => {
    cy.visit("http://localhost:5173/order"); 

    cy.get('input[value="S"]').check().should("be.checked");

    cy.get('select').select("normal");

    cy.get('input[value="Tavuk Izgara"]').check();
    cy.get('input[value="Mısır"]').check();
    cy.get('input[value="Soğan"]').check();
    cy.get('input[value="Domates"]').check();
    cy.get('input[value="Biber"]').check();

    cy.get('input[value="Tavuk Izgara"]').should("be.checked");
    cy.get('input[value="Mısır"]').should("be.checked");
    cy.get('input[value="Soğan"]').should("be.checked");
    cy.get('input[value="Domates"]').should("be.checked");
    cy.get('input[value="Biber"]').should("be.checked");

    cy.get('[data-cy="totalPrice"]').should("contain","145.5₺");

  });
  it("2 malzeme seçildiğinde uyarı verir", () => {
    cy.visit("http://localhost:5173/order"); 

    cy.on("window:alert", (text) => {
    expect(text).to.contain("En az 3 malzeme seçmelisiniz.");
    });

    cy.get('input[value="Tavuk Izgara"]').check();
    cy.get('input[value="Mısır"]').check();

    cy.get('input[value="Tavuk Izgara"]').should("be.checked");
    cy.get('input[value="Mısır"]').should("be.checked");

    cy.get(".submitButton").click();

  });

});