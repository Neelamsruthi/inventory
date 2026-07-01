import { useEffect, useState } from "react";
import api from "../../api/api";

const Dashboard = () => {

  const [data, setData] = useState({
    products: 0,
    categories: 0,
    suppliers: 0,
    customers: 0,
    sales: 0,
    lowStock: []
  });

  const loadDashboard = async () => {
    try {
      const [p, c, s, cu, sa, ls] = await Promise.all([
        api.get("/products"),
        api.get("/categories"),
        api.get("/suppliers"),
        api.get("/customers"),
        api.get("/sales"),
        api.get("/reports/low-stock")
      ]);

      setData({
        products: p.data.data.length,
        categories: c.data.data.length,
        suppliers: s.data.data.length,
        customers: cu.data.data.length,
        sales: sa.data.data.length,
        lowStock: ls.data.data
      });

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="container-fluid p-4 bg-light min-vh-100">
      {/* Dashboard Title */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">Dashboard</h2>
          <p className="text-muted small mb-0">Overview and real-time operations analytics</p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="row g-4">
        {/* Total Products Card */}
        <div className="col-10 col-sm-6 col-md-4 col-xl-3 mx-auto mx-sm-0">
          <div className="card h-100 border-0 border-top border-4 border-primary shadow-sm rounded-3">
            <div className="card-body p-4">
              <span className="text-uppercase tracking-wider text-muted fw-semibold small d-block mb-2">Total Products</span>
              <h1 className="display-6 fw-bold text-dark mb-0">{data.products}</h1>
            </div>
          </div>
        </div>

        {/* Total Categories Card */}
        <div className="col-10 col-sm-6 col-md-4 col-xl-3 mx-auto mx-sm-0">
          <div className="card h-100 border-0 border-top border-4 border-success shadow-sm rounded-3">
            <div className="card-body p-4">
              <span className="text-uppercase tracking-wider text-muted fw-semibold small d-block mb-2">Total Categories</span>
              <h1 className="display-6 fw-bold text-dark mb-0">{data.categories}</h1>
            </div>
          </div>
        </div>

        {/* Total Suppliers Card */}
        <div className="col-10 col-sm-6 col-md-4 col-xl-3 mx-auto mx-sm-0">
          <div className="card h-100 border-0 border-top border-4 border-warning shadow-sm rounded-3">
            <div className="card-body p-4">
              <span className="text-uppercase tracking-wider text-muted fw-semibold small d-block mb-2">Total Suppliers</span>
              <h1 className="display-6 fw-bold text-dark mb-0">{data.suppliers}</h1>
            </div>
          </div>
        </div>

        {/* Total Customers Card */}
        <div className="col-10 col-sm-6 col-md-4 col-xl-3 mx-auto mx-sm-0">
          <div className="card h-100 border-0 border-top border-4 border-info shadow-sm rounded-3">
            <div className="card-body p-4">
              <span className="text-uppercase tracking-wider text-muted fw-semibold small d-block mb-2">Total Customers</span>
              <h1 className="display-6 fw-bold text-dark mb-0">{data.customers}</h1>
            </div>
          </div>
        </div>
      </div>

      {/* Low Stock Data Section */}
      <div className="card border-0 shadow-sm rounded-3 mt-4 overflow-hidden">
        <div className="card-header bg-white border-0 py-3 px-4 d-flex align-items-center justify-content-between">
          <div>
            <h5 className="fw-bold mb-0 text-dark">Low Stock Products</h5>
            <small className="text-muted">Items dropping below safe inventory thresholds</small>
          </div>
          {data.lowStock.length > 0 && (
            <span className="badge bg-danger rounded-pill px-3 py-2 fw-semibold">
              {data.lowStock.length} Alerts
            </span>
          )}
        </div>

        <div className="card-body p-0">
          {data.lowStock.length === 0 ? (
            <div className="text-center py-5">
              <p className="text-muted mb-0">All stock structural units are currently fully sound.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0 custom-table">
                <thead className="table-light text-secondary text-uppercase fs-7 border-bottom">
                  <tr>
                    <th className="py-3 px-4">Product Name</th>
                    <th className="py-3 px-4 text-center">Current Stock</th>
                    <th className="py-3 px-4 text-center">Minimum Threshold</th>
                    <th className="py-3 px-4 text-end">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.lowStock.map((item) => (
                    <tr key={item._id} className="border-bottom-0">
                      <td className="py-3 px-4 fw-medium text-dark">{item.productName}</td>
                      <td className="py-3 px-4 text-center text-danger fw-bold">{item.stock}</td>
                      <td className="py-3 px-4 text-center text-muted">{item.minimumStock}</td>
                      <td className="py-3 px-4 text-end">
                        <span className="badge bg-danger-subtle text-danger border border-danger-subtle px-2.5 py-1.5 rounded">
                          Low Stock
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;