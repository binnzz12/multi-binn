function ProfileApp() {
  try {
    const [currentUser, setCurrentUser] = React.useState(null);
    const [activeTab, setActiveTab] = React.useState('photos');

    React.useEffect(() => {
      const user = localStorage.getItem('currentUser');
      if (user) {
        setCurrentUser(JSON.parse(user));
      }
    }, []);

    const userPhotos = [
      { id: 1, imageUrl: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800', title: 'Lari Pagi Saya', author: currentUser?.name || 'User', price: 25000, likes: 234 },
      { id: 2, imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800', title: 'Kemenangan di Lomba', author: currentUser?.name || 'User', price: 50000, likes: 456 }
    ];

    return (
      <div className="min-h-screen bg-gray-50">
        <Header currentUser={currentUser} setCurrentUser={setCurrentUser} />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {currentUser?.isDeveloper && (
              <div className="mb-6">
                <WalletBalance balance={347000} />
              </div>
            )}
            
            <div className="bg-white rounded-2xl p-8 mb-6">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-[#004E89] flex items-center justify-center text-white text-4xl font-bold">
                  {currentUser?.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-3xl font-bold mb-2">{currentUser?.name || 'Guest User'}</h1>
                  <p className="text-gray-600 mb-4">{currentUser?.email || 'guest@example.com'}</p>
                  <div className="flex gap-6 justify-center md:justify-start">
                    <div className="text-center">
                      <div className="text-2xl font-bold">12</div>
                      <div className="text-sm text-gray-600">Photos</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">1.2k</div>
                      <div className="text-sm text-gray-600">Followers</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">89</div>
                      <div className="text-sm text-gray-600">Following</div>
                    </div>
                  </div>
                </div>
                <button className="btn-primary">Edit Profile</button>
              </div>
            </div>

            <div className="bg-white rounded-2xl overflow-hidden">
              <div className="flex border-b">
                <button
                  onClick={() => setActiveTab('photos')}
                  className={`flex-1 py-4 font-medium ${activeTab === 'photos' ? 'border-b-2 border-[#FF6B35] text-[#FF6B35]' : 'text-gray-600'}`}
                >
                  My Photos
                </button>
                <button
                  onClick={() => setActiveTab('purchased')}
                  className={`flex-1 py-4 font-medium ${activeTab === 'purchased' ? 'border-b-2 border-[#FF6B35] text-[#FF6B35]' : 'text-gray-600'}`}
                >
                  Purchased
                </button>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {userPhotos.map(photo => (
                    <PhotoCard key={photo.id} photo={photo} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  } catch (error) {
    console.error('ProfileApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ProfileApp />);