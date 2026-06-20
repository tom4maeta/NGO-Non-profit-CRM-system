const router = require('express').Router();
const service = require('./volunteers.service');

// Return volunteer profiles (used by admin dashboard)
router.get('/', async (req, res) => {
	try {
		const profiles = await service.listProfiles();
		return res.json(profiles);
	} catch (err) {
		console.error('Failed to fetch volunteer profiles', err);
		return res.status(500).json({ error: 'Failed to fetch volunteer profiles' });
	}
});

// Return volunteer shifts
router.get('/shifts', async (req, res) => {
	try {
		const shifts = await service.listShifts();
		return res.json(shifts);
	} catch (err) {
		console.error('Failed to fetch volunteer shifts', err);
		return res.status(500).json({ error: 'Failed to fetch volunteer shifts' });
	}
});

module.exports = router;
