describe("Test suite - Conjunto de pruebas", () => {  // funcion para hacer las pruebas

beforeEach( () => {  // hooks    https://docs.cypress.io/app/core-concepts/writing-and-organizing-tests
  
  cy.visit("http://zero.webappsecurity.com")

})



it("Nombre prueba", () => { // formato de prueba


})



it("Validar pagina inicio", () => {

    //cy.visit("http://zero.webappsecurity.com")  ya se usa en el hook no es necesario repetirlo
    cy.get('.active > img').should("be.visible")
    cy.get('.active > .custom > h4').contains("Online Banking")
})




it("E2E - tranferencia de fondos", () => {  // se debe hacer paso a paso 

  //cy.visit("http://zero.webappsecurity.com")  ya se usa en el hook
  cy.get('#signin_button').click()
  cy.get('#user_login').type("username")
  cy.get('#user_password').type("password")
  cy.get('.btn').click()
  cy.get('#transfer_funds_tab > a').click()
  cy.get('#tf_fromAccountId').select(2)
  cy.get('#tf_toAccountId').select(4)
  cy.get('#tf_amount').type("465")
  cy.get('#tf_description').type("Prueba transferencia")
  cy.get('#btn_submit').click()
  cy.get('#btn_submit').click()
  cy.get('.alert').contains("You successfully submitted your transaction.")


})


it("Nombre prueba", () => { // formato de prueba si se le da   ->  it.only("Nombre prueba", () => {  }) cypress solo correra esta funcion(prueba)


})



/*Cypress.on('uncaught:exception', (err, runnable) => {
  // si el error es sobre 'appendChild', lo ignoramos
  if (err.message.includes('appendChild')) {
    return false; // evita que Cypress falle el test
  }
})*/



})