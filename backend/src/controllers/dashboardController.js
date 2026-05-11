const CleaningRecord = require('../models/CleaningRecord');
const Scale = require('../models/Scale');
const Resident = require('../models/Resident');

// Obter dados do dashboard
const getDashboardData = async (req, res) => {
  try {
    const today = new Date();
    const year = today.getFullYear();
    const week = Math.ceil((today.getDate() + new Date(year, today.getMonth(), 1).getDay()) / 7);

    // Próximo responsável
    const nextScale = await Scale.findOne({
      status: 'ativo'
    }).populate('resident', 'name email apartment phone');

    // Limpezas pendentes
    const pendingRecords = await CleaningRecord.countDocuments({
      status: { $in: ['pendente', 'em-andamento'] }
    });

    // Limpezas concluídas
    const completedRecords = await CleaningRecord.countDocuments({
      status: 'concluído'
    });

    // Limpezas atrasadas
    const lateRecords = await CleaningRecord.countDocuments({
      status: 'atrasado'
    });

    // Moradores mais ativos
    const activeResidents = await CleaningRecord.aggregate([
      {
        $match: { status: 'concluído' }
      },
      {
        $group: {
          _id: '$resident',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 5
      },
      {
        $lookup: {
          from: 'residents',
          localField: '_id',
          foreignField: '_id',
          as: 'residentData'
        }
      }
    ]);

    // Estatísticas da semana
    const weekRecords = await CleaningRecord.find({
      week,
      year
    });

    const weekStats = {
      total: weekRecords.length,
      completed: weekRecords.filter(r => r.status === 'concluído').length,
      pending: weekRecords.filter(r => r.status === 'pendente').length,
      late: weekRecords.filter(r => r.status === 'atrasado').length
    };

    res.status(200).json({
      success: true,
      data: {
        nextResponsible: nextScale,
        stats: {
          pending: pendingRecords,
          completed: completedRecords,
          late: lateRecords,
          week: weekStats
        },
        activeResidents,
        today: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao obter dados do dashboard',
      error: error.message
    });
  }
};

// Gráfico semanal
const getWeeklyChart = async (req, res) => {
  try {
    const today = new Date();
    const year = today.getFullYear();

    const data = [];
    for (let week = 1; week <= 4; week++) {
      const records = await CleaningRecord.find({
        week,
        year
      });

      data.push({
        week,
        total: records.length,
        completed: records.filter(r => r.status === 'concluído').length,
        pending: records.filter(r => r.status === 'pendente').length,
        late: records.filter(r => r.status === 'atrasado').length
      });
    }

    res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao obter gráfico semanal',
      error: error.message
    });
  }
};

// Gráfico mensal
const getMonthlyChart = async (req, res) => {
  try {
    const { month = new Date().getMonth() + 1, year = new Date().getFullYear() } = req.query;

    const data = await CleaningRecord.aggregate([
      {
        $match: {
          year: parseInt(year)
        }
      },
      {
        $group: {
          _id: '$week',
          completed: {
            $sum: {
              $cond: [{ $eq: ['$status', 'concluído'] }, 1, 0]
            }
          },
          pending: {
            $sum: {
              $cond: [{ $eq: ['$status', 'pendente'] }, 1, 0]
            }
          },
          late: {
            $sum: {
              $cond: [{ $eq: ['$status', 'atrasado'] }, 1, 0]
            }
          }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    res.status(200).json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao obter gráfico mensal',
      error: error.message
    });
  }
};

// Moradores com atraso
const getLateResidents = async (req, res) => {
  try {
    const today = new Date();
    const year = today.getFullYear();
    const week = Math.ceil((today.getDate() + new Date(year, today.getMonth(), 1).getDay()) / 7);

    const lateRecords = await CleaningRecord.find({
      status: 'atrasado'
    })
    .populate('resident', 'name email apartment phone')
    .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      lateResidents: lateRecords
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erro ao obter moradores atrasados',
      error: error.message
    });
  }
};

module.exports = {
  getDashboardData,
  getWeeklyChart,
  getMonthlyChart,
  getLateResidents
};
