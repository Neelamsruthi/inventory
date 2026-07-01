import { useEffect, useState } from "react";
import api from "../api/api";
import toast from "react-hot-toast";

const Profile = () => {
    const [profile, setProfile] = useState({
        name: "",
        email: ""
    });

    const [password, setPassword] = useState({
        currentPassword: "",
        newPassword: ""
    });

    const loadProfile = async () => {
        try {
            const res = await api.get("/profile");
            setProfile({
                name: res.data.data.name,
                email: res.data.data.email
            });
        } catch (err) {
            toast.error(err.response?.data?.message);
        }
    };

    useEffect(() => {
        loadProfile();
    }, []);

    const updateProfile = async (e) => {
        e.preventDefault();

        try {
            await api.put("/profile", profile);
            toast.success("Profile Updated");
        } catch (err) {
            toast.error(err.response?.data?.message);
        }
    };

    const changePassword = async (e) => {
        e.preventDefault();

        try {
            await api.put("/profile/change-password", password);

            toast.success("Password Changed");

            setPassword({
                currentPassword: "",
                newPassword: ""
            });

        } catch (err) {
            toast.error(err.response?.data?.message);
        }
    };

    return (
        <div className="container">

            <h2 className="mb-4">Profile</h2>

            <div className="card mb-4">

                <div className="card-header">
                    Update Profile
                </div>

                <div className="card-body">

                    <form onSubmit={updateProfile}>

                        <div className="mb-3">
                            <label>Name</label>

                            <input
                                className="form-control"
                                value={profile.name}
                                onChange={(e) =>
                                    setProfile({
                                        ...profile,
                                        name: e.target.value
                                    })
                                }
                            />
                        </div>

                        <div className="mb-3">
                            <label>Email</label>

                            <input
                                className="form-control"
                                value={profile.email}
                                onChange={(e) =>
                                    setProfile({
                                        ...profile,
                                        email: e.target.value
                                    })
                                }
                            />
                        </div>

                        <button className="btn btn-primary">
                            Update Profile
                        </button>

                    </form>

                </div>

            </div>

            <div className="card">

                <div className="card-header">
                    Change Password
                </div>

                <div className="card-body">

                    <form onSubmit={changePassword}>

                        <div className="mb-3">
                            <label>Current Password</label>

                            <input
                                type="password"
                                className="form-control"
                                value={password.currentPassword}
                                onChange={(e) =>
                                    setPassword({
                                        ...password,
                                        currentPassword: e.target.value
                                    })
                                }
                            />
                        </div>

                        <div className="mb-3">
                            <label>New Password</label>

                            <input
                                type="password"
                                className="form-control"
                                value={password.newPassword}
                                onChange={(e) =>
                                    setPassword({
                                        ...password,
                                        newPassword: e.target.value
                                    })
                                }
                            />
                        </div>

                        <button className="btn btn-success">
                            Change Password
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
};

export default Profile;