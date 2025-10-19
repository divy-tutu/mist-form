import React, { useState } from 'react';

export default function MistForm() {
  const [formData, setFormData] = useState({
    name: '',
    regNumber: '',
    birthday: '',
    webdevAnswer: null,
  });

  const handleNameChange = (e) => {
    const value = e.target.value;
    if (/^[a-zA-Z\s]*$/.test(value) || value === '') {
      setFormData({ ...formData, name: value });
    }
  };

  const handleRegChange = (e) => {
    const value = e.target.value;
    if (/^[0-9]*$/.test(value) || value === '') {
      setFormData({ ...formData, regNumber: value.slice(0, 9) });
    }
  };

  const handleDateChange = (e) => {
    setFormData({ ...formData, birthday: e.target.value });
  };

  const handleYes = () => {
    setFormData({ ...formData, webdevAnswer: true });
  };

  const handleNo = () => {
    setFormData({ ...formData, webdevAnswer: false });
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header */}
      <div className="bg-gray-600 text-white px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="/image.png" alt="MIST Logo" className="h-12 w-12" />
          <span className="text-2xl font-bold">MIST</span>
        </div>
        <span className="text-sm">Name, Reg Number, Contact Number of person submitting</span>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex p-8 gap-8">
        {/* Left Side - Form */}
        <div className="flex-1 max-w-md">
          {/* Name Input */}
          <div className="mb-8">
            <label className="text-white text-sm mb-2 block">
              Enter Name<br />
              <span className="text-xs">(Should be letters only)</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={handleNameChange}
              className="w-full bg-gray-500 text-white px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder=""
            />
          </div>

          {/* Reg Number Input */}
          <div className="mb-8">
            <label className="text-white text-sm mb-2 block">
              Enter Reg Number<br />
              <span className="text-xs">(Should be 9 numbers only)</span>
            </label>
            <input
              type="text"
              value={formData.regNumber}
              onChange={handleRegChange}
              className="w-full bg-gray-500 text-white px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder=""
            />
          </div>

          {/* Birthday Input */}
          <div className="mb-8">
            <label className="text-white text-sm mb-2 block">
              Enter birthday<br />
              <span className="text-xs">(Use react calendar form validation here)</span>
            </label>
            <input
              type="date"
              value={formData.birthday}
              onChange={handleDateChange}
              className="w-full bg-gray-500 text-white px-4 py-3 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Webdev Question */}
          <div>
            <label className="text-white text-sm mb-4 block">
              Is webdev the best domain? :)<br />
              <span className="text-xs">(On clicking green here, the red on the sheet disappears and only green yes visible)</span>
            </label>
            <div className="flex gap-4">
              <button
                onClick={handleYes}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  formData.webdevAnswer === true
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-600 text-white hover:bg-gray-700'
                }`}
              >
                YES
              </button>
              <button
                onClick={handleNo}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  formData.webdevAnswer === false
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-600 text-white hover:bg-gray-700'
                }`}
              >
                NO
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Display Sheet */}
        <div className="flex-1 bg-white rounded-lg p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-center mb-8">MIST Mancomm Member 69</h2>

          <div className="space-y-6">
            <div>
              <p className="text-gray-700">My name is</p>
              <p className="text-lg font-semibold text-black mt-1">{formData.name || '—'}</p>
            </div>

            <div>
              <p className="text-gray-700">My registration number is</p>
              <p className="text-lg font-semibold text-black mt-1">{formData.regNumber || '—'}</p>
            </div>

            <div>
              <p className="text-gray-700">My birthday is on DD/MM/YYY (Use data entered by user in calendar)</p>
              <p className="text-lg font-semibold text-black mt-1">
                {formData.birthday
                  ? new Date(formData.birthday).toLocaleDateString('en-GB')
                  : '—'}
              </p>
            </div>

            <div className="pt-6">
              <p className="text-gray-700 mb-4">Is webdev the best domain? :)</p>
              <div className="flex gap-4">
                {formData.webdevAnswer !== false && (
                  <button className="px-8 py-3 bg-green-500 text-white rounded-full font-semibold">
                    YES
                  </button>
                )}
                {formData.webdevAnswer !== true && (
                  <button className="px-8 py-3 bg-red-500 text-white rounded-full font-semibold">
                    NO
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}