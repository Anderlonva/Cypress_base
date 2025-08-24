describe("Test suite - Conjunto de pruebas", () => {  // funcion para hacer las pruebas

    beforeEach( () => {  // hooks    https://docs.cypress.io/app/core-concepts/writing-and-organizing-tests
      
      cy.visit("https://anderson-londono.netlify.app/")
    
    })
    
    
        
    it("ver estudios", () => { 
        cy.get(':nth-child(2) > .nav-link').click()
        
    })
    
    
    
    /*Cypress.on('uncaught:exception', (err, runnable) => {
      // si el error es sobre 'appendChild', lo ignoramos
      if (err.message.includes('appendChild')) {
        return false; // evita que Cypress falle el test
      }
    })*/
    
    
    
    })