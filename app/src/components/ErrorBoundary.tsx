import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="app" style={{ textAlign: 'center', paddingTop: 40 }}>
          <div style={{ fontFamily: 'Mitr, sans-serif', fontSize: 28, marginBottom: 12 }}>
            ขออภัย เกิดข้อผิดพลาด
          </div>
          <p style={{ color: 'var(--muted)', marginBottom: 24 }}>
            กรุณาลองใหม่อีกครั้ง หรือรีเฟรชหน้า
          </p>
          <button
            className="bigbtn"
            style={{ width: 'auto', display: 'inline-flex', padding: '16px 32px' }}
            onClick={() => {
              this.setState({ error: null })
              window.location.hash = '#/'
              window.location.reload()
            }}
          >
            ลองใหม่
          </button>
        </div>
      )
    }
    return this.props.children
  }
}