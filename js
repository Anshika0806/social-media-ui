
let posts = [];
let currentView = 'home';


document.addEventListener('DOMContentLoaded', function() {
    
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    loadPosts();
    
    showHome();
});

const samplePosts = [
    {
        id: 1,
        title: "I want to learn advance react",
        content: "Advance react will be covered after this project",
        tags: ["Advanced", "React", "Learning"],
        timeAgo: "2 hours ago",
        reachCount: 10000,
        likes: 45,
        liked: false
    },
    {
        id: 2,
        title: "I am learning React",
        content: "I am learning React with practical approach using projects",
        tags: ["Learning", "JavaScript", "React"],
        timeAgo: "5 hours ago",
        reachCount: 10000,
        likes: 32,
        liked: false
    },
    {
        id: 3,
        title: "Going to Mumbai",
        content: "Hi Friends, I am going to Mumbai for my vacations.",
        tags: [],
        timeAgo: "1 day ago",
        reachCount: null,
        likes: 18,
        liked: false
    }
];


function loadPosts() {
    posts = [...samplePosts];
    renderPosts();
}

function showHome() {
    currentView = 'home';
    document.getElementById('postsContainer').classList.remove('hidden');
    document.getElementById('createPostForm').classList.add('hidden');
    
  
    updateActiveButton('home');
}
function showCreatePost() {
    currentView = 'create';
    document.getElementById('postsContainer').classList.add('hidden');
    document.getElementById('createPostForm').classList.remove('hidden');
    
    updateActiveButton('create');
    
    document.getElementById('postTitle').focus();
}

function updateActiveButton(activeButton) {
    const buttons = document.querySelectorAll('aside button');
    buttons.forEach(button => {
        button.classList.remove('bg-gray-800', 'text-white');
        button.classList.add('text-gray-300');
    });
    
    if (activeButton === 'home') {
        buttons[0].classList.add('bg-gray-800', 'text-white');
        buttons[0].classList.remove('text-gray-300');
    } else if (activeButton === 'create') {
        buttons[1].classList.add('bg-gray-800', 'text-white');
        buttons[1].classList.remove('text-gray-300');
    }
}


function createPost(event) {
    event.preventDefault();
    
    const title = document.getElementById('postTitle').value.trim();
    const content = document.getElementById('postContent').value.trim();
    const tagsInput = document.getElementById('postTags').value.trim();
    
    if (!title || !content) {
        alert('Please fill in both title and content');
        return;
    }
    

    const tags = tagsInput ? tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag) : [];
    
 
    const newPost = {
        id: Date.now(),
        title: title,
        content: content,
        tags: tags,
        timeAgo: 'Just now',
        reachCount: 0,
        likes: 0,
        liked: false
    };
    posts.unshift(newPost);
    
  
    document.getElementById('postTitle').value = '';
    document.getElementById('postContent').value = '';
    document.getElementById('postTags').value = '';
    
    showNotification('Post created successfully!');
    

    showHome();
    
   
    renderPosts();
}


function likePost(button) {
    const postElement = button.closest('.bg-white');
    const postIndex = Array.from(postElement.parentNode.children).indexOf(postElement);
    
    if (posts[postIndex]) {
        posts[postIndex].liked = !posts[postIndex].liked;
        posts[postIndex].likes += posts[postIndex].liked ? 1 : -1;
        
        const heartIcon = button.querySelector('i');
        const likeText = button.querySelector('span');
        
        if (posts[postIndex].liked) {
            button.classList.add('text-red-500');
            button.classList.remove('text-gray-500');
            heartIcon.setAttribute('fill', 'currentColor');
            likeText.textContent = `Like (${posts[postIndex].likes})`;
            
        
            button.classList.add('liked');
            setTimeout(() => button.classList.remove('liked'), 300);
        } else {
            button.classList.remove('text-red-500');
            button.classList.add('text-gray-500');
            heartIcon.removeAttribute('fill');
            likeText.textContent = `Like (${posts[postIndex].likes})`;
        }
    }
}

function renderPosts() {
    const container = document.getElementById('postsContainer');
 
    const postElements = container.children;
    for (let i = 0; i < postElements.length; i++) {
        postElements[i].classList.add('slide-in');
    }
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function showNotification(message) {
  
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 fade-in';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function setupSearch() {
    const searchInput = document.querySelector('input[placeholder="Search..."]');
    
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            showAllPosts();
        } else {
            filterPosts(searchTerm);
        }
    });
}
function filterPosts(searchTerm) {
    const postElements = document.querySelectorAll('#postsContainer > div');
    
    postElements.forEach(postElement => {
        const title = postElement.querySelector('h2').textContent.toLowerCase();
        const content = postElement.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || content.includes(searchTerm)) {
            postElement.style.display = 'block';
        } else {
            postElement.style.display = 'none';
        }
    });
}

function showAllPosts() {
    const postElements = document.querySelectorAll('#postsContainer > div');
    postElements.forEach(postElement => {
        postElement.style.display = 'block';
    });
}

document.addEventListener('DOMContentLoaded', function() {
    setupSearch();
});

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

function smoothScrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}
function addButtonLoadingState(button, text = 'Loading...') {
    const originalText = button.textContent;
    button.textContent = text;
    button.classList.add('loading');
    button.disabled = true;
    
    return function removeLoadingState() {
        button.textContent = originalText;
        button.classList.remove('loading');
        button.disabled = false;
    };
}

function formatTime(date) {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
}

window.showHome = showHome;
window.showCreatePost = showCreatePost;
window.createPost = createPost;
window.likePost = likePost;
window.toggleMobileMenu = toggleMobileMenu;
