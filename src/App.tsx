import { useState, useRef } from 'react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import './App.css'

/**
 * EORI 证书生成器主组件
 * 用户输入公司信息后生成精美的 PDF 证书
 */
function App() {
  const [companyName, setCompanyName] = useState('')
  const [address, setAddress] = useState('')
  const [eoriNumber, setEoriNumber] = useState('')
  const certificateRef = useRef<HTMLDivElement>(null)

  /**
   * 获取当前日期格式化字符串
   */
  const getCurrentDate = () => {
    const now = new Date()
    return now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })
  }

  /**
   * 导出 PDF 文件（横向 A4）
   */
  const handleExportPDF = async () => {
    if (!certificateRef.current) return

    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: true
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      })

      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save(`EORI_Certificate_${companyName.replace(/\s+/g, '_')}.pdf`)
    } catch (error) {
      console.error('PDF export error:', error)
      alert('PDF 导出失败，请查看控制台')
    }
  }

  return (
    <div className="app-container">
      {/* 左侧表单 */}
      <div className="form-panel">
        <div className="form-header">
          <h1>EORI Certificate Generator</h1>
          <p>Generate your Economic Operators Registration and Identification certificate</p>
        </div>
        
        <div className="form-content">
          <div className="form-group">
            <label htmlFor="companyName">Company Name</label>
            <input
              id="companyName"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Enter your company name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="eoriNumber">EORI Number</label>
            <input
              id="eoriNumber"
              type="text"
              value={eoriNumber}
              onChange={(e) => setEoriNumber(e.target.value)}
              placeholder="e.g. DE123456789012"
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Registered Address</label>
            <textarea
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your company's registered address"
              rows={3}
            />
          </div>

          <button className="export-btn" onClick={handleExportPDF}>
            Download PDF
          </button>
        </div>
      </div>

      {/* 右侧预览 */}
      <div className="preview-panel">
        <div className="certificate-wrapper">
          <div className="certificate" ref={certificateRef}>
            {/* 欧式复古边框 */}
            <div className="certificate-border">
              <div className="corner corner-tl"></div>
              <div className="corner corner-tr"></div>
              <div className="corner corner-bl"></div>
              <div className="corner corner-br"></div>
              
              <div className="certificate-inner">
                {/* 证书标题 */}
                <div className="certificate-header">
                  <h1>CERTIFICATE</h1>
                  <h2>Economic Operators Registration and Identification</h2>
                </div>

                {/* 装饰分隔线 */}
                <div className="divider">
                  <span className="divider-line"></span>
                  <span className="divider-ornament">✦</span>
                  <span className="divider-line"></span>
                </div>

                {/* 证书主体内容 */}
                <div className="certificate-body">
                  <p className="intro-text">This is to certify that</p>
                  
                  {/* 公司名称突出显示 */}
                  <div className="company-display">
                    <span className="company-name">{companyName || 'Company Name'}</span>
                  </div>

                  <p className="address-text">{address || 'Company Address'}</p>

                  <p className="registration-text">
                    has been assigned the following EORI number for customs and trade operations:
                  </p>

                  {/* EORI 编号框 */}
                  <div className="eori-display">
                    <span className="eori-label">EORI Number</span>
                    <span className="eori-number">{eoriNumber || 'XX000000000000'}</span>
                  </div>
                </div>

                {/* 日期和签名区域 */}
                <div className="certificate-footer">
                  <div className="date-section">
                    <p className="date-value">{getCurrentDate()}</p>
                    <div className="footer-line"></div>
                    <p className="date-label">Date of Issue</p>
                  </div>

                  <div className="signature-section">
                    <p className="auth-name">EORI Team</p>
                    <p className="auth-dept">Business Tax & Customs</p>
                    <div className="footer-line"></div>
                    <p className="signature-label">Authorized By</p>
                  </div>
                </div>

                {/* 底部备注 */}
                <div className="certificate-note">
                  <p>
                    <strong>Verification:</strong> EORI number validity can be verified at: <span className="verify-url">https://ec.europa.eu/taxation_customs/dds2/eos/eori_validation.jsp?Lang=en</span>
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
