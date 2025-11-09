const ChartJS = window.Chart;

function DeveloperApp() {
  try {
    const [currentUser, setCurrentUser] = React.useState(null);
    const [activeTab, setActiveTab] = React.useState('overview');
    const chartRef = React.useRef(null);
    const chartInstance = React.useRef(null);

    React.useEffect(() => {
      const user = localStorage.getItem('currentUser');
      if (user) {
        setCurrentUser(JSON.parse(user));
      }
    }, []);

    React.useEffect(() => {
      if (activeTab === 'overview' && chartRef.current) {
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }
        
        const ctx = chartRef.current.getContext('2d');
        chartInstance.current = new ChartJS(ctx, {
          type: 'line',
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
              label: 'API Calls',
              data: [120, 190, 300, 500, 420, 650],
              borderColor: '#FF6B35',
              tension: 0.4
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                display: false
              }
            }
          }
        });
      }

      return () => {
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }
      };
    }, [activeTab]);

    const apiEndpoints = [
      { method: 'GET', endpoint: '/api/photos', description: 'Get all photos' },
      { method: 'GET', endpoint: '/api/photos/:id', description: 'Get photo by ID' },
      { method: 'POST', endpoint: '/api/photos', description: 'Upload new photo' },
      { method: 'GET', endpoint: '/api/users/:id', description: 'Get user profile' }
    ];

    return (
      <div className="min-h-screen bg-gray-50">
        <Header currentUser={currentUser} setCurrentUser={setCurrentUser} />
        
        <main className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">Developer Dashboard</h1>
            <p className="text-gray-600">API documentation and analytics</p>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden mb-6">
            <div className="flex border-b">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-4 font-medium ${activeTab === 'overview' ? 'border-b-2 border-[#FF6B35] text-[#FF6B35]' : 'text-gray-600'}`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('api')}
                className={`px-6 py-4 font-medium ${activeTab === 'api' ? 'border-b-2 border-[#FF6B35] text-[#FF6B35]' : 'text-gray-600'}`}
              >
                API Documentation
              </button>
            </div>

            {activeTab === 'overview' && (
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-blue-50 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center">
                        <div className="icon-zap text-xl text-white"></div>
                      </div>
                      <div className="text-2xl font-bold">2,450</div>
                    </div>
                    <p className="text-sm text-gray-600">Total API Calls</p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-green-500 flex items-center justify-center">
                        <div className="icon-image text-xl text-white"></div>
                      </div>
                      <div className="text-2xl font-bold">1,234</div>
                    </div>
                    <p className="text-sm text-gray-600">Photos Uploaded</p>
                  </div>
                  <div className="bg-orange-50 rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center">
                        <div className="icon-users text-xl text-white"></div>
                      </div>
                      <div className="text-2xl font-bold">567</div>
                    </div>
                    <p className="text-sm text-gray-600">Active Users</p>
                  </div>
                </div>
                <canvas ref={chartRef}></canvas>
              </div>
            )}

            {activeTab === 'api' && (
              <div className="p-6">
                <h3 className="text-xl font-bold mb-4">API Endpoints</h3>
                <div className="space-y-4">
                  {apiEndpoints.map((api, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`px-3 py-1 rounded text-xs font-medium ${
                          api.method === 'GET' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                        }`}>
                          {api.method}
                        </span>
                        <code className="text-sm font-mono">{api.endpoint}</code>
                      </div>
                      <p className="text-sm text-gray-600">{api.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    );
  } catch (error) {
    console.error('DeveloperApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<DeveloperApp />);