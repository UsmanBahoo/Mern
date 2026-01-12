import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Home() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchProtectedData = async () => {
      try {
        setLoading(true)
        const token = localStorage.getItem('token')
        const response = await axios.get('http://localhost:5000/api/protected', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        setData(response.data)
        setError(null)
        console.log('Protected data:', response.data)
      } catch (error) {
        console.error('Error fetching protected data:', error)
        setError(error.response?.data?.message || 'Failed to fetch data')
      } finally {
        setLoading(false)
      }
    }
    fetchProtectedData()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Protected Data</h1>
            <p className="text-slate-400">Authenticated user information</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
          >
            Logout
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="relative w-12 h-12 mb-4">
              <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-purple-600 rounded-full animate-spin"></div>
              <div className="absolute inset-1 bg-slate-900 rounded-full"></div>
            </div>
            <p className="text-slate-300 font-medium">Loading data...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-6 mb-6">
            <div className="flex items-start">
              <svg className="w-6 h-6 text-red-500 mr-3 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="text-red-500 font-semibold">Error</h3>
                <p className="text-red-400 text-sm mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Data Display */}
        {!loading && data && !error && (
          <div className="bg-slate-800 rounded-lg shadow-2xl border border-slate-700 overflow-hidden">
            <div className="bg-linear-to-r from-blue-600 to-purple-600 px-8 py-6">
              <h2 className="text-2xl font-bold text-white">✓ User Information</h2>
            </div>
            <div className="p-8 space-y-6">
              {data.message && (
                <div className="bg-green-500/10 border border-green-500/50 rounded-lg p-5">
                  <p className="text-green-400 text-sm font-semibold">Status</p>
                  <p className="text-white mt-2 text-lg font-medium">{data.message}</p>
                </div>
              )}
              
              {data.user && (
                <div className="space-y-4">
                  <h3 className="text-white font-semibold text-lg border-b border-slate-700 pb-3">User Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-700/50 rounded-lg p-5 border border-slate-600 hover:border-blue-500/50 transition">
                      <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Name</p>
                      <p className="text-white mt-2 text-lg font-medium">{data.user.name}</p>
                    </div>
                    <div className="bg-slate-700/50 rounded-lg p-5 border border-slate-600 hover:border-blue-500/50 transition">
                      <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Email</p>
                      <p className="text-white mt-2 text-lg font-medium break-all">{data.user.email}</p>
                    </div>
                    <div className="bg-slate-700/50 rounded-lg p-5 border border-slate-600 hover:border-blue-500/50 transition">
                      <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Token Issued</p>
                      <p className="text-white mt-2 text-sm">{new Date(data.user.iat * 1000).toLocaleString()}</p>
                    </div>
                    <div className="bg-slate-700/50 rounded-lg p-5 border border-slate-600 hover:border-blue-500/50 transition">
                      <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Token Expires</p>
                      <p className="text-white mt-2 text-sm">{new Date(data.user.exp * 1000).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !data && !error && (
          <div className="text-center py-16">
            <p className="text-slate-400 text-lg">No data available</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home