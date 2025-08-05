describe('Adventure',()=>{
    it('should visit Carverd homepage',()=>{
        cy.visit ('/');
    })
    it('should open the Brethorn ',()=>{
        cy.visit ('/');
        cy.get('a[href="/adventure/1"]').click();
        cy.get('#title').should('have.text','Breithorn, Pennine Alps')
    })
    it('click the comment  button',()=>{
        cy.visit ('/');
        cy.get('a[href="/adventure/1"]').click();
        cy.contains('Reset Comments').click()
        cy.contains('Add Comment').click();
        cy.get('#name').type('Josh')
        cy.get('#comment-text').type('What a great  adventure!')
        cy.get('#add-comment-button').click()
        cy.get('.card-body blockquote:last-child footer').should('have.text','Josh')
        // cy.get('div[data-test-automation="user-comments"] blockquote:last-child').then($el=>{
        //     cy.wrap($el).find('p').should('have.text','What a great adventure!')
        // })
    })
    it('should not post a comment if the comment text is missing',()=>{
        cy.visit ('/');
        cy.get('a[href="/adventure/1"]').click();
        cy.contains('Add Comment').click();
        cy.get('#name').type('Josh')
        //cy.get('#comment-text').type('What a great  adventure!')
        cy.get('#add-comment-button').click()
        // cy.get('.card-body blockquote:last-child footer').should('have.text','Josh')
        cy.get('div[data-test-automation="comment-text"] .text-danger').should('have.text','Comment is required.')
    })
})
// .card-body blockquote:last-child