import React, { Component } from "react";

class Watchlist extends Component {
  constructor(props) {
    super(props);
    this.state = { input: "" };
  }

  handleChange = (e) => this.setState({ input: e.target.value });

  handleKeyDown = (e) => {
    if (e.key === "Enter") this.handleAdd();
  };

  handleAdd = () => {
    if (this.state.input.trim() === "") return;
    this.props.addToWatchlist({ title: this.state.input.trim(), emoji: "🎬" });
    this.setState({ input: "" });
  };

  render() {
    const { watchlist, removeFromWatchlist } = this.props;

    return (
      <div className="card">
        {/* Header */}
        <div className="movies-page-header" style={{ marginBottom: "24px" }}>
          <div>
            <div className="section-label">Your Collection</div>
            <div className="section-title">Watchlist</div>
          </div>
          {watchlist.length > 0 && (
            <div className="count-badge">{watchlist.length} saved</div>
          )}
        </div>

        {/* Stats */}
        {watchlist.length > 0 && (
          <div className="watchlist-stats">
            <div className="wl-stat">
              <div className="wl-stat-icon">🎬</div>
              <div>
                <div className="wl-stat-val">{watchlist.length}</div>
                <div className="wl-stat-label">Total Films</div>
              </div>
            </div>
            <div className="wl-stat">
              <div className="wl-stat-icon">⏱️</div>
              <div>
                <div className="wl-stat-val">~{watchlist.length * 2}h</div>
                <div className="wl-stat-label">Watch Time</div>
              </div>
            </div>
            <div className="wl-stat">
              <div className="wl-stat-icon">🎞️</div>
              <div>
                <div className="wl-stat-val">{watchlist.length}</div>
                <div className="wl-stat-label">To Watch</div>
              </div>
            </div>
          </div>
        )}

        {/* Add row */}
        <div className="watchlist-add-row">
          <input
            type="text"
            className="input"
            placeholder="✏️  Add a movie title..."
            value={this.state.input}
            onChange={this.handleChange}
            onKeyDown={this.handleKeyDown}
          />
          <button className="btn btn-primary" onClick={this.handleAdd}>
            + Add
          </button>
        </div>

        {/* List */}
        {watchlist.length === 0 ? (
          <div className="watchlist-empty">
            <div className="empty-film">🎞️</div>
            <div className="empty-title">No Films Saved Yet</div>
            <p className="empty-sub">Browse movies and hit ❤️ to save them here,<br />or type a title above.</p>
          </div>
        ) : (
          <div className="watchlist-list">
            {watchlist.map((movie, index) => (
              <div key={index} className="watchlist-item">
                <div className="wl-num">{String(index + 1).padStart(2, "0")}</div>
                <div className="wl-icon">{movie.emoji || "🎬"}</div>
                <div className="wl-info">
                  <div className="wl-title">{movie.title}</div>
                  <div className="wl-meta">
                    {movie.year ? `${movie.year} · ` : ""}{movie.genre || "In your collection"}
                  </div>
                </div>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeFromWatchlist(movie.title)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
}

export default Watchlist;