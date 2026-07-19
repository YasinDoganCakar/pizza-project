describe("Order Page", () => {
  it("Order Form Test", () => {
    cy.visit("http://localhost:5173/order"); //sayfa aç

    cy.get('input[id="name"]') //name
    .type("Yasin Doğan Çakar")
    .should("have.value","Yasin Doğan Çakar");

    cy.get('input[value="M"]').check().should("be.checked");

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

    cy.get(".submitButton").click();

    cy.url().should("include", "/success");

  });
});