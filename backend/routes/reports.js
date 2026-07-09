const express = require('express');
const router = express.Router();

module.exports = (db, authMiddleware) => {
  router.get('/incident-types', authMiddleware, (req, res) => {
    try {
      db.all(`SELECT * FROM incident_types`, (err, rows) => {
        if (err) {
          return res.status(500).json({ error: 'Database error' });
        }
        res.json({ types: rows || [] });
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  router.post('/generate', authMiddleware, (req, res) => {
    try {
      const { incidentId } = req.body;
      
      if (!incidentId) {
        return res.status(400).json({ error: 'incidentId requis' });
      }

      db.get(
        `SELECT * FROM incidents WHERE id = ?`,
        [incidentId],
        (err, incident) => {
          if (err) {
            return res.status(500).json({ error: 'Database error' });
          }

          if (!incident) {
            return res.status(404).json({ error: 'Incident not found' });
          }

          db.get(
            `SELECT * FROM incident_types WHERE type = ?`,
            [incident.type],
            (err, incidentType) => {
              if (err) {
                return res.status(500).json({ error: 'Database error' });
              }

              const report = {
                incidentId: incident.id,
                timestamp: new Date(incident.timestamp).toLocaleString(),
                type: incident.type || 'Unknown Attack',
                sourceIP: incident.sourceIP || 'N/A',
                severity: incident.severity?.toUpperCase() || 'MEDIUM',
                status: incident.status || 'Open',
                description: incidentType?.description || 'Security incident detected during system monitoring.',
                recommendation: incidentType?.recommendation || 'Review incident logs and implement appropriate security measures',
                affectedServices: incidentType?.affectedServices || 'System Services',
                impactLevel: incidentType?.impactLevel || 'MEDIUM',
                generatedDate: new Date().toLocaleString()
              };

              res.json({ success: true, ...report });
            }
          );
        }
      );
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  return router;
};
