function UploadApp() {
  try {
    const [currentUser, setCurrentUser] = React.useState(null);
    const [photoPreview, setPhotoPreview] = React.useState(null);
    const [formData, setFormData] = React.useState({
      title: '',
      description: '',
      price: '',
      location: '',
      eventDate: ''
    });

    React.useEffect(() => {
      const user = localStorage.getItem('currentUser');
      if (user) {
        const userData = JSON.parse(user);
        if (userData.isDeveloper) {
          setCurrentUser(userData);
        } else {
          alert('Akses ditolak. Hanya owner yang dapat mengupload foto.');
          window.location.href = 'index.html';
        }
      } else {
        alert('Silakan login terlebih dahulu sebagai owner.');
        window.location.href = 'index.html';
      }
    }, []);

    const handleFileChange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPhotoPreview(reader.result);
        };
        reader.readAsDataURL(file);
      }
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      alert('Photo uploaded successfully!');
      window.location.href = 'profile.html';
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <Header currentUser={currentUser} setCurrentUser={setCurrentUser} />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-2">Upload Your Running Photo</h1>
            <p className="text-gray-600 mb-8">Share your running moments with the world</p>

            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8">
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Photo</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#FF6B35] transition-colors cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="photo-upload"
                    required
                  />
                  <label htmlFor="photo-upload" className="cursor-pointer">
                    {photoPreview ? (
                      <div className="relative">
                        <img src={photoPreview} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium">
                          RUNSHOT • {currentUser?.name || 'User'}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="icon-image text-6xl text-gray-300 mb-4"></div>
                        <p className="text-gray-600">Klik untuk upload foto</p>
                        <p className="text-xs text-gray-500 mt-2">Watermark otomatis ditambahkan</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#FF6B35]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Harga (Rp)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    placeholder="25000"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#FF6B35]"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Contoh: 25000, 50000, 100000</p>
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#FF6B35]"
                  rows="4"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#FF6B35]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Event Date</label>
                  <input
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({...formData, eventDate: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#FF6B35]"
                  />
                </div>
              </div>

              <button type="submit" className="w-full btn-primary mt-8">
                Upload Photo
              </button>
            </form>
          </div>
        </main>

        <Footer />
      </div>
    );
  } catch (error) {
    console.error('UploadApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<UploadApp />);