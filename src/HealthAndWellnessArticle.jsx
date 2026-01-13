import React from 'react'

function HealthAndWellnessArticle() {
  return (
    <div className="card">
              <div className="card-header">
                <h3><i className="fas fa-newspaper"></i> Health & Wellness</h3>
                <button className="btn btn-sm btn-primary">More</button>
              </div>

              <div className="articles-grid">
                <div className="article-card">
                  <div className="article-image"><i className="fas fa-heart"></i></div>
                  <div className="article-content">
                    <h4>Managing Hypertension</h4>
                    <p>Lifestyle changes and medication tips</p>
                    <small className="read-time">5 min read</small>
                  </div>
                </div>

                <div className="article-card">
                  <div className="article-image"><i className="fas fa-apple-alt"></i></div>
                  <div className="article-content">
                    <h4>Diabetes Nutrition Guide</h4>
                    <p>Healthy eating for blood sugar control</p>
                    <small className="read-time">7 min read</small>
                  </div>
                </div>
              </div>
            </div>
  )
}

export default HealthAndWellnessArticle