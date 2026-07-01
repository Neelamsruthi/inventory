import Navbar from "../components/Navbar";

const Home = () => {
    return (
        <>
            <Navbar />

            {/* Hero Section Container */}
            <div className="container py-5 my-4">
                <div className="row justify-content-center text-center">
                    <div className="col-lg-8 col-md-10">
                        {/* Decorative Icon Wrapper */}
                        <div className="d-inline-flex p-3 bg-primary bg-opacity-10 rounded-circle text-primary mb-4 shadow-sm fs-2">
                            📦
                        </div>
                        
                        <h1 className="display-4 fw-extrabold text-dark tracking-tight mb-3">
                            Inventory Management System
                        </h1>

                        <p className="lead text-secondary mx-auto mb-4 fs-5 style={{ maxWidth: '600px' }}">
                            Welcome to the Inventory Management System. Securely log in to seamlessly manage your real-time stock levels, track suppliers, handle customer invoices, and process data metrics.
                        </p>

                    </div>
                </div>

                {/* Quick Feature Grid Highlights */}
                <div className="row g-4 mt-2 justify-content-center">
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 bg-light-subtle p-3">
                            <div className="card-body">
                                <h5 className="card-title fw-bold text-dark mb-2">📊 Live Stock Tracking</h5>
                                <p className="card-text small text-muted mb-0">Monitor SKU inventory items, low stock warnings, and multi-warehouse balances automatically.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 bg-light-subtle p-3">
                            <div className="card-body">
                                <h5 className="card-title fw-bold text-dark mb-2">🤝 Supplier Coordination</h5>
                                <p className="card-text small text-muted mb-0">Record raw resource delivery channels, manage partner ledger profiles, and review purchase updates.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card h-100 shadow-sm border-0 bg-light-subtle p-3">
                            <div className="card-body">
                                <h5 className="card-title fw-bold text-dark mb-2">🧾 Invoicing & Sales</h5>
                                <p className="card-text small text-muted mb-0">Generate instant legal billing transactions, calculate custom discounts, and review profit metrics.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Home;