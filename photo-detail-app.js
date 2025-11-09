function PhotoDetailApp() {
  try {
    const [currentUser, setCurrentUser] = React.useState(null);
    const [photo, setPhoto] = React.useState(null);

    React.useEffect(() => {
      const user = localStorage.getItem('currentUser');
      if (user) {
        setCurrentUser(JSON.parse(user));
      }

      const urlParams = new URLSearchParams(window.location.search);
      const photoId = urlParams.get('id');
      
      const samplePhotos = {
        '1': { id: 1, imageUrl: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1200', title: 'Lari Pagi di Taman Kota', author: 'Alex Runner', price: 25000, likes: 234, description: 'Momen indah lari pagi di taman kota dengan pencahayaan sempurna.' },
        '2': { id: 2, imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200', title: 'Finish Line Marathon', author: 'Sarah Sprint', price: 50000, likes: 456, description: 'Momen inspiratif saat melewati garis finish marathon.' }
      };
      
      setPhoto(samplePhotos[photoId] || samplePhotos['1']);
    }, []);

    const [showPaymentModal, setShowPaymentModal] = React.useState(false);
    const [invoiceNumber, setInvoiceNumber] = React.useState('');

    const generateInvoice = () => {
      const random = Math.floor(100000 + Math.random() * 900000);
      return `ZPAY-${random}`;
    };

    const handlePurchase = () => {
      const invoice = generateInvoice();
      setInvoiceNumber(invoice);
      setShowPaymentModal(true);
    };

    const handleWhatsAppConfirm = () => {
      const phoneNumber = '6285330105729';
      const message = encodeURIComponent(
        `Halo, saya ingin memesan produk: ${photo.title}\n` +
        `Metode Pembayaran: DANA\n` +
        `Invoice: ${invoiceNumber}\n` +
        `Nominal: Rp${photo.price.toLocaleString('id-ID')}\n` +
        `Saya sudah melakukan pembayaran ke 085330105729.\n` +
        `Mohon konfirmasi pesanan saya.`
      );
      window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
      setShowPaymentModal(false);
    };

    if (!photo) return null;

    return (
      <div className="min-h-screen bg-gray-50">
        <Header currentUser={currentUser} setCurrentUser={setCurrentUser} />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  className="w-full rounded-2xl shadow-lg"
                />
              </div>
              
              <div>
                <h1 className="text-3xl font-bold mb-4">{photo.title}</h1>
                
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#004E89] flex items-center justify-center">
                    <span className="text-white font-medium">{photo.author[0]}</span>
                  </div>
                  <div>
                    <p className="font-medium">{photo.author}</p>
                    <p className="text-sm text-gray-600">Photographer</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold text-[#FF6B35]">Rp{photo.price.toLocaleString('id-ID')}</span>
                    <div className="flex items-center gap-2 text-gray-600">
                      <div className="icon-heart text-xl"></div>
                      <span>{photo.likes} likes</span>
                    </div>
                  </div>
                  <button onClick={handlePurchase} className="w-full btn-primary">
                    Beli Foto
                  </button>
                  <p className="text-xs text-gray-500 text-center mt-2">
                    Foto akan dikirim tanpa watermark
                  </p>
                </div>

                {showPaymentModal && (
                  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl p-6 max-w-md w-full">
                      <h3 className="text-xl font-bold mb-4">Instruksi Pembayaran</h3>
                      
                      <div className="bg-blue-50 rounded-xl p-4 mb-4">
                        <p className="text-sm text-gray-600 mb-2">Invoice Number:</p>
                        <p className="text-lg font-bold text-[#FF6B35] mb-3">{invoiceNumber}</p>
                        
                        <p className="text-sm text-gray-600 mb-2">Total Pembayaran:</p>
                        <p className="text-2xl font-bold mb-3">Rp{photo.price.toLocaleString('id-ID')}</p>
                        
                        <p className="text-sm text-gray-600 mb-2">Transfer ke DANA:</p>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
                            <div className="icon-wallet text-lg text-white"></div>
                          </div>
                          <p className="text-lg font-bold">085330105729</p>
                        </div>
                      </div>

                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                        <p className="text-xs text-gray-700">
                          ⚠️ Setelah transfer, klik tombol di bawah untuk konfirmasi via WhatsApp
                        </p>
                      </div>

                      <button 
                        onClick={handleWhatsAppConfirm}
                        className="w-full btn-primary flex items-center justify-center gap-2"
                      >
                        <div className="icon-message-circle text-xl"></div>
                        Konfirmasi via WhatsApp
                      </button>
                      
                      <button 
                        onClick={() => setShowPaymentModal(false)} 
                        className="w-full mt-3 py-2 text-gray-600 hover:text-gray-800"
                      >
                        Batal
                      </button>
                    </div>
                  </div>
                )}

                <div className="bg-white rounded-xl p-6">
                  <h3 className="font-bold mb-3">Description</h3>
                  <p className="text-gray-600">{photo.description}</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  } catch (error) {
    console.error('PhotoDetailApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<PhotoDetailApp />);