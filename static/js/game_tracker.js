/**
 * Game Tracker Module
 * Tracks user interactions with games for XP validation
 */

class GameTracker {
    constructor(subject, chapter, iframeElement = null) {
        this.subject = subject;
        this.chapter = chapter;
        this.iframeElement = iframeElement;
        this.interactionCount = 0;
        this.timeSpent = 0;
        this.startTime = Date.now();
        this.trackingInterval = null;
        this.lastUpdateTime = Date.now();
    }

    /**
     * Initialize tracking
     */
    init() {
        this.startTimeTracking();
        this.setupEventListeners();
    }

    /**
     * Start time tracking
     */
    startTimeTracking() {
        this.trackingInterval = setInterval(() => {
            this.timeSpent = Math.floor((Date.now() - this.startTime) / 1000);
        }, 1000);
    }

    /**
     * Setup event listeners for interaction tracking
     */
    setupEventListeners() {
        // Track various user interactions
        const events = ['click', 'mousedown', 'keydown', 'touchstart', 'dragstart'];

        // Handler function
        const handler = () => this.trackInteraction();

        if (this.iframeElement) {
            // Track inside iframe
            try {
                this.iframeElement.addEventListener('load', () => {
                    try {
                        const iframeDoc = this.iframeElement.contentDocument || this.iframeElement.contentWindow.document;
                        events.forEach(eventType => {
                            iframeDoc.addEventListener(eventType, handler, { passive: true });
                        });

                        // Canvas support
                        const canvas = iframeDoc.querySelector('canvas');
                        if (canvas) {
                            canvas.addEventListener('click', handler);
                            canvas.addEventListener('mousedown', handler);
                            canvas.addEventListener('touchstart', handler);
                        }
                    } catch (e) {
                        console.log('Cannot access iframe content (CORS), using fallback tracking');
                        this.iframeElement.contentWindow.addEventListener('focus', handler);
                        this.iframeElement.contentWindow.addEventListener('blur', handler);
                        // Also track clicks on the iframe wrapper/container if possible, or just focus
                        this.iframeElement.addEventListener('mouseover', handler); // Weak signal but better than nothing
                    }
                });
            } catch (e) {
                console.error("Iframe access error", e);
            }
        } else {
            // Track on main document
            events.forEach(eventType => {
                document.addEventListener(eventType, handler, { passive: true });
            });
        }
    }

    /**
     * Track a single interaction
     */
    trackInteraction() {
        this.interactionCount++;

        // Update UI if element exists
        const countElement = document.getElementById('interactionCount');
        if (countElement) {
            countElement.textContent = this.interactionCount;
        }

        // Send update every 5 interactions or every 10 seconds
        const timeSinceLastUpdate = Date.now() - this.lastUpdateTime;
        if (this.interactionCount % 5 === 0 || timeSinceLastUpdate > 10000) {
            this.sendUpdate();
        }
    }

    /**
     * Send interaction update to backend
     */
    async sendUpdate() {
        this.lastUpdateTime = Date.now();

        try {
            const response = await fetch('/api/track_game_interaction', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    subject: this.subject,
                    chapter: this.chapter,
                    time_spent: this.timeSpent
                })
            });

            const data = await response.json();

            if (data.success) {
                console.log('Interaction tracked:', data.interaction_count);
                return true;
            } else {
                console.error('Failed to track interaction:', data.message);
                return false;
            }
        } catch (error) {
            console.error('Error sending interaction update:', error);
            return false;
        }
    }

    /**
     * Claim XP for completing the game
     */
    async claimXP() {
        // Send final update before claiming
        await this.sendUpdate();

        try {
            const response = await fetch('/api/claim_game_xp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    subject: this.subject,
                    chapter: this.chapter
                })
            });

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error claiming XP:', error);
            return {
                success: false,
                message: 'An error occurred while claiming XP'
            };
        }
    }

    /**
     * Stop tracking
     */
    stop() {
        if (this.trackingInterval) {
            clearInterval(this.trackingInterval);
            this.trackingInterval = null;
        }
    }

    /**
     * Get current stats
     */
    getStats() {
        return {
            interactionCount: this.interactionCount,
            timeSpent: this.timeSpent,
            isValid: this.interactionCount >= 5 && this.timeSpent >= 10
        };
    }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GameTracker;
}
