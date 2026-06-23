import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <p className="label-eyebrow mb-2">Get started</p>
      <h1 className="text-3xl mb-7">Create your account</h1>

      <form onSubmit={handleSubmit} className="card p-6 flex flex-col gap-4">
        <Field label="Name" type="text" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
        <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
        <Field
          label="Password"
          type="password"
          value={form.password}
          onChange={(v) => setForm({ ...form, password: v })}
          minLength={6}
        />
        {error && <p className="text-sm text-clay">{error}</p>}
        <button type="submit" disabled={loading} className="btn-primary w-full mt-1">
          {loading ? "Creating account…" : "Register"}
        </button>
      </form>

      <p className="text-sm text-ink/60 mt-5 text-center">
        Already have an account? <Link to="/login" className="text-moss font-medium">Log in</Link>
      </p>
    </div>
  );
}

function Field({ label, type, value, onChange, minLength }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-ink/60 mb-1.5 block">{label}</span>
      <input
        type={type}
        required
        minLength={minLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-paper border border-mist rounded-card px-4 py-2.5 text-sm focus:outline-none focus:border-moss"
      />
    </label>
  );
}
