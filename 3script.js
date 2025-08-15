    
    //back button starts
    document.addEventListener('DOMContentLoaded', function() {
    
    const backButton = document.querySelector('.back-button');
    if (backButton) {
        backButton.addEventListener('click', function() {
            
            window.location.href = 'index.html';
        });
    }
    
    // Subscribe button starts
    const subscribeButton = document.querySelector('.subscribe-button');
    if (subscribeButton) {
        subscribeButton.addEventListener('click', function() {
            if (this.textContent === 'Subscribe to GDG') {
                this.textContent = 'Subscribed';
                this.style.backgroundColor = '#e0e0e0';
                this.style.color = '#666';
            } else {
                this.textContent = 'Subscribe to GDG';
                this.style.backgroundColor = 'white';
                this.style.color = '#00bcd4';
            }
        });
    }
    
    // Voting functionality 
    const postUpvote = document.querySelector('.post-votes .fa-arrow-up');
    const postDownvote = document.querySelector('.post-votes .fa-arrow-down');
    const postVoteCount = document.querySelector('.post-votes span');
    
    if (postUpvote && postDownvote && postVoteCount) {
        postUpvote.addEventListener('click', function() {
            if (this.style.color === 'rgb(255, 87, 34)') {
                // Remove upvote
                this.style.color = '#888'
                let count = parseFloat(postVoteCount.textContent);
                postVoteCount.textContent = (count - 0.1).toFixed(1) + 'k';
            } else {
                // Add upvote
                this.style.color = '#ff5722';
                if (postDownvote.style.color === 'rgb(148, 148, 255)') {
                    // Remove downvote if exists
                    postDownvote.style.color = '#888';
                    let count = parseFloat(postVoteCount.textContent);
                    postVoteCount.textContent = (count + 0.2).toFixed(1) + 'k';
                } else {
                    let count = parseFloat(postVoteCount.textContent);
                    postVoteCount.textContent = (count + 0.1).toFixed(1) + 'k';
                }
            }
        });
        
        postDownvote.addEventListener('click', function() {
            if (this.style.color === 'rgb(148, 148, 255)') {
                // Remove downvote
                this.style.color = '#888';
                let count = parseFloat(postVoteCount.textContent);
                postVoteCount.textContent = (count + 0.1).toFixed(1) + 'k';
            } else {
                // Add downvote
                this.style.color = '#9494ff';
                if (postUpvote.style.color === 'rgb(255, 87, 34)') {
                    // Remove upvote if exists
                    postUpvote.style.color = '#888';
                    let count = parseFloat(postVoteCount.textContent);
                    postVoteCount.textContent = (count - 0.2).toFixed(1) + 'k';
                } else {
                    let count = parseFloat(postVoteCount.textContent);
                    postVoteCount.textContent = (count - 0.1).toFixed(1) + 'k';
                }
            }
        });
    }
    
    // Voting functionality for comments
    const commentUpvotes = document.querySelectorAll('.comment-votes .fa-arrow-up');
    const commentDownvotes = document.querySelectorAll('.comment-votes .fa-arrow-down');
    
    commentUpvotes.forEach((upvote, index) => {
        const downvote = commentDownvotes[index];
        const voteCount = upvote.nextElementSibling;
        
        upvote.addEventListener('click', function() {
            if (this.style.color === 'rgb(255, 87, 34)') {
                // Remove upvote
                this.style.color = '#888';
                let count = parseFloat(voteCount.textContent);
                if (count >= 1000) {
                    voteCount.textContent = ((count - 100) / 1000).toFixed(1) + 'k';
                } else {
                    voteCount.textContent = count - 1;
                }
            } else {
                // Add upvote
                this.style.color = '#ff5722';
                if (downvote.style.color === 'rgb(148, 148, 255)') {
                    // Remove downvote if exists
                    downvote.style.color = '#888';
                    let count = parseFloat(voteCount.textContent);
                    if (count >= 1000) {
                        voteCount.textContent = ((count + 200) / 1000).toFixed(1) + 'k';
                    } else {
                        voteCount.textContent = count + 2;
                    }
                } else {
                    let count = parseFloat(voteCount.textContent);
                    if (count >= 1000) {
                        voteCount.textContent = ((count + 100) / 1000).toFixed(1) + 'k';
                    } else {
                        voteCount.textContent = count + 1;
                    }
                }
            }
        });
        
        downvote.addEventListener('click', function() {
            if (this.style.color === 'rgb(148, 148, 255)') {
                // Remove downvote
                this.style.color = '#888';
                let count = parseFloat(voteCount.textContent);
                if (count >= 1000) {
                    voteCount.textContent = ((count + 100) / 1000).toFixed(1) + 'k';
                } else {
                    voteCount.textContent = count + 1;
                }
            } else {
                // Add downvote
                this.style.color = '#9494ff';
                if (upvote.style.color === 'rgb(255, 87, 34)') {
                    // Remove upvote if exists
                    upvote.style.color = '#888';
                    let count = parseFloat(voteCount.textContent);
                    if (count >= 1000) {
                        voteCount.textContent = ((count - 200) / 1000).toFixed(1) + 'k';
                    } else {
                        voteCount.textContent = count - 2;
                    }
                } else {
                    let count = parseFloat(voteCount.textContent);
                    if (count >= 1000) {
                        voteCount.textContent = ((count - 100) / 1000).toFixed(1) + 'k';
                    } else {
                        voteCount.textContent = count - 1;
                    }
                }
            }
        });
    });
    
    // Reply button functionality
    const replyButtons = document.querySelectorAll('.reply-button');
    replyButtons.forEach(button => {
        button.addEventListener('click', function() {
            // In a real app, this would open a reply form
            alert('Reply functionality would be implemented here');
        });
    });
    
    // More options functionality
    const moreOptionsButtons = document.querySelectorAll('.comment-actions .more-options');
    moreOptionsButtons.forEach(button => {
        button.addEventListener('click', function() {
            // In a real app, this would open a dropdown menu
            alert('More options menu would appear here');
        });
    });
    
    // Load more comments functionality
    const loadMoreButton = document.querySelector('.load-more');
    if (loadMoreButton) {
        loadMoreButton.addEventListener('click', function() {
            // In a real app, this would load more comments from the server
            this.textContent = 'Loading...';
            
            // Simulate loading delay
            setTimeout(() => {
                this.style.display = 'none';
                alert('More comments would be loaded here');
            }, 1000);
        });
    }
    
    // Filter dropdown functionality
    const filterDropdowns = document.querySelectorAll('.filter-dropdown');
    filterDropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function() {
            const filterName = this.querySelector('span:first-child').textContent;
            // In a real app, this would open a dropdown with filter options
            alert(`${filterName} options would appear here`);
        });
    });
    
    // Chat button functionality
  
    
    // Share button functionality
    const shareButton = document.querySelector('.share-button');
    if (shareButton) {
        shareButton.addEventListener('click', function() {
            // In a real app, this would open share options
            alert('Share options would appear here');
        });
    }
});

