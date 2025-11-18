import 'package:flutter/material.dart';
import '../models/models_menbre.dart';
import '../theme.dart';
import '../widgets/member_header.dart';

class MembreScreen extends StatefulWidget {
  final FamilyMember member;

  const MembreScreen({super.key, required this.member});

  @override
  State<MembreScreen> createState() => _MembreScreenState();
}

class _MembreScreenState extends State<MembreScreen>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;

  final List<Map<String, String>> _treatments = [
    {
      "name": "Paracétamol",
      "dosage": "500mg",
      "schedule": "08:00, 14:00, 20:00 • 3x/jour",
      "duration": "7 jours",
      "next": "14:00",
      "note": "Prendre après les repas",
    },
    {
      "name": "Ibuprofène",
      "dosage": "400mg",
      "schedule": "09:00, 21:00 • 2x/jour",
      "duration": "5 jours",
      "next": "21:00",
    },
  ];

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 3, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final member = widget.member;

    return Scaffold(
      backgroundColor: Colors.grey[100],
      body: Column(
        children: [
          MemberHeader(member: member, onBack: () => Navigator.pop(context)),

          Container(
            color: Colors.white,
            child: TabBar(
              controller: _tabController,
              indicator: BoxDecoration(
                color: AppColors.primary.withOpacity(0.1),
                borderRadius: BorderRadius.circular(25),
              ),
              labelColor: AppColors.primary,
              unselectedLabelColor: Colors.black87,
              labelStyle: const TextStyle(fontWeight: FontWeight.bold),
              unselectedLabelStyle:
                  const TextStyle(fontWeight: FontWeight.w500),
              indicatorPadding:
                  const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
              tabs: const [
                Tab(text: "Vue d'ensemble"),
                Tab(text: "Traitements"),
                Tab(text: "Historique"),
              ],
            ),
          ),

          Expanded(
            child: TabBarView(
              controller: _tabController,
              children: [
                _buildVueEnsemble(),
                _buildTraitements(),
                _buildHistorique(),   
              ],
            ),
          ),
        ],
      ),
    );
  }

  // Vue d’ensemble
  Widget _buildVueEnsemble() {
    final member = widget.member;
    final adherence = member.adherencePercent;
    final taken = member.takenTreatments;
    final total = member.totalTreatments;
    final remaining = (total - taken).clamp(0, total);

    return SingleChildScrollView(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (adherence < 80)
            Container(
              padding: const EdgeInsets.all(12),
              margin: const EdgeInsets.only(bottom: 16),
              decoration: BoxDecoration(
                color: Colors.orange.shade50,
                borderRadius: BorderRadius.circular(8),
                border: Border.all(color: Colors.orange.shade200),
              ),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Icon(Icons.warning_amber_rounded,
                      color: Colors.orange, size: 22),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(
                      "L’observance de ${member.name} est en dessous de 80%. Vérifiez les prises manquées.",
                      style: const TextStyle(color: Colors.orange, fontSize: 13),
                    ),
                  ),
                ],
              ),
            ),

          _buildProgressSection(taken, total, remaining),
          const SizedBox(height: 20),

          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: const [
              Text("Prochaines prises",
                  style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
              Text("2 restante(s)",
                  style: TextStyle(color: Colors.black54, fontSize: 13)),
            ],
          ),
          const SizedBox(height: 8),

          _treatmentCard(
            name: "Paracétamol",
            dosage: "500mg",
            schedule: "08:00, 14:00, 20:00 • 3x/jour",
            duration: "7 jours",
            next: "14:00",
            note: "Prendre après les repas",
          ),
          _treatmentCard(
            name: "Ibuprofène",
            dosage: "400mg",
            schedule: "09:00, 21:00 • 2x/jour",
            duration: "5 jours",
            next: "21:00",
          ),

          const SizedBox(height: 25),
          const Text("Statistiques hebdomadaires",
              style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
          const SizedBox(height: 10),
          _weeklyStats(),
        ],
      ),
    );
  }

  // Traitements
  Widget _buildTraitements() {
    return SingleChildScrollView(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Text("Traitements",
                  style: TextStyle(fontWeight: FontWeight.bold, fontSize: 18)),
              ElevatedButton.icon(
                onPressed: _openAddTreatmentDialog,
                icon: const Icon(Icons.add, color: Colors.white, size: 18),
                label: const Text("Ajouter",
                    style: TextStyle(color: Colors.white)),
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.black,
                  shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(8)),
                  padding:
                      const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),

          for (var t in _treatments)
            _treatmentCardEditable(
              name: t["name"]!,
              dosage: t["dosage"]!,
              schedule: t["schedule"]!,
              duration: t["duration"]!,
              next: t["next"]!,
              note: t["note"],
            ),
        ],
      ),
    );
  }

  // ONGLET HISTORIQUE 
  Widget _buildHistorique() {
    return SingleChildScrollView(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            "Historique des prises",
            style: TextStyle(fontWeight: FontWeight.bold, fontSize: 18),
          ),
          const SizedBox(height: 6),
          Text(
            "Suivi de l’observance de ${widget.member.name}",
            style: const TextStyle(color: Colors.black54, fontSize: 13),
          ),
          const SizedBox(height: 20),

          _historyCard(
            name: "Paracétamol",
            dosage: "500mg",
            date: "29 octobre 2025 • 08:00",
            status: "Pris",
            color: Colors.green,
          ),

          _historyCard(
            name: "Ibuprofène",
            dosage: "400mg",
            date: "29 octobre 2025 • 09:00",
            status: "Pris",
            color: Colors.green,
          ),

          _historyCard(
            name: "Paracétamol",
            dosage: "500mg",
            date: "28 octobre 2025 • 20:00",
            status: "Manqué",
            color: Colors.red,
            note: "Oubli",
          ),
        ],
      ),
    );
  }

  // Carte Historique
  Widget _historyCard({
    required String name,
    required String dosage,
    required String date,
    required String status,
    required Color color,
    String? note,
  }) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: color.withOpacity(0.4)),
        boxShadow: const [
          BoxShadow(color: Colors.black12, blurRadius: 5, offset: Offset(0, 2)),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text("$name — $dosage",
                      style: const TextStyle(
                          fontWeight: FontWeight.bold, fontSize: 15)),
                  const SizedBox(height: 4),
                  Text(date, style: const TextStyle(color: Colors.black54)),
                ],
              ),
              Container(
                padding:
                    const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: color.withOpacity(0.15),
                  borderRadius: BorderRadius.circular(8),
                ),
                child: Text(
                  status,
                  style: TextStyle(
                      color: color, fontWeight: FontWeight.w600, fontSize: 13),
                ),
              ),
            ],
          ),

          if (note != null) ...[
            const SizedBox(height: 6),
            Text(
              note,
              style: const TextStyle(
                  color: Colors.black54,
                  fontSize: 13,
                  fontStyle: FontStyle.italic),
            ),
          ]
        ],
      ),
    );
  }

  //Formulaire d’ajout
  void _openAddTreatmentDialog() {
    final nameController = TextEditingController();
    final dosageController = TextEditingController();
    final scheduleController = TextEditingController();
    final durationController = TextEditingController();
    final nextController = TextEditingController();

    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text("Ajouter un traitement"),
        content: SingleChildScrollView(
          child: Column(
            children: [
              TextField(
                  controller: nameController,
                  decoration:
                      const InputDecoration(labelText: "Nom du médicament")),
              TextField(
                  controller: dosageController,
                  decoration: const InputDecoration(labelText: "Dosage")),
              TextField(
                  controller: scheduleController,
                  decoration: const InputDecoration(labelText: "Fréquence")),
              TextField(
                  controller: durationController,
                  decoration: const InputDecoration(labelText: "Durée")),
              TextField(
                  controller: nextController,
                  decoration:
                      const InputDecoration(labelText: "Prochaine prise")),
            ],
          ),
        ),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(context),
              child: const Text("Annuler")),
          ElevatedButton(
            onPressed: () {
              setState(() {
                _treatments.add({
                  "name": nameController.text,
                  "dosage": dosageController.text,
                  "schedule": scheduleController.text,
                  "duration": durationController.text,
                  "next": nextController.text,
                });
              });
              Navigator.pop(context);
            },
            child: const Text("Enregistrer"),
          ),
        ],
      ),
    );
  }

  // --- Carte simple (Vue d’ensemble)
  Widget _treatmentCard({
    required String name,
    required String dosage,
    required String schedule,
    required String duration,
    required String next,
    String? note,
  }) {
    return Container(
      margin: const EdgeInsets.only(bottom: 16),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(14),
        boxShadow: const [
          BoxShadow(color: Colors.black12, blurRadius: 5, offset: Offset(0, 2)),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.all(6),
                decoration: BoxDecoration(
                  color: AppColors.primary.withOpacity(0.1),
                  shape: BoxShape.circle,
                ),
                child: const Icon(Icons.medication_outlined,
                    color: AppColors.primary, size: 20),
              ),
              const SizedBox(width: 10),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(name,
                      style: const TextStyle(
                          fontSize: 16, fontWeight: FontWeight.bold)),
                  Text(dosage, style: const TextStyle(color: Colors.black54)),
                ],
              ),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            children: [
              const Icon(Icons.access_time, size: 16, color: Colors.grey),
              const SizedBox(width: 4),
              Text(schedule, style: const TextStyle(color: Colors.grey)),
            ],
          ),
          const SizedBox(height: 4),
          Text("Durée: $duration",
              style: const TextStyle(color: Colors.black54, fontSize: 13)),
          const SizedBox(height: 6),
          Container(
            padding:
                const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            decoration: BoxDecoration(
              color: Colors.grey[100],
              borderRadius: BorderRadius.circular(6),
            ),
            child: Text(
              "Prochaine prise: $next",
              style: const TextStyle(
                  color: Colors.black87,
                  fontSize: 13,
                  fontWeight: FontWeight.w500),
            ),
          ),
          if (note != null) ...[
            const SizedBox(height: 6),
            Text(note,
                style: const TextStyle(color: Colors.black54, fontSize: 13)),
          ],
        ],
      ),
    );
  }

  // --- Carte éditable (onglet Traitements)
  Widget _treatmentCardEditable({
    required String name,
    required String dosage,
    required String schedule,
    required String duration,
    required String next,
    String? note,
  }) {
    return Container(
      margin: const EdgeInsets.only(bottom: 16),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(14),
        boxShadow: const [
          BoxShadow(color: Colors.black12, blurRadius: 5, offset: Offset(0, 2)),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.all(6),
                    decoration: BoxDecoration(
                      color: AppColors.primary.withOpacity(0.1),
                      shape: BoxShape.circle,
                    ),
                    child: const Icon(Icons.medication_outlined,
                        color: AppColors.primary, size: 20),
                  ),
                  const SizedBox(width: 10),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(name,
                          style: const TextStyle(
                              fontSize: 16, fontWeight: FontWeight.bold)),
                      Text(dosage,
                          style: const TextStyle(color: Colors.black54)),
                    ],
                  ),
                ],
              ),
              Row(
                children: [
                  IconButton(
                    icon: const Icon(Icons.edit,
                        size: 18, color: Colors.black54),
                    onPressed: () {},
                  ),
                  IconButton(
                    icon: const Icon(Icons.delete,
                        size: 18, color: Colors.red),
                    onPressed: () {
                      setState(() {
                        _treatments.removeWhere(
                            (t) => t["name"] == name && t["dosage"] == dosage);
                      });
                    },
                  ),
                ],
              ),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            children: [
              const Icon(Icons.access_time, size: 16, color: Colors.grey),
              const SizedBox(width: 4),
              Text(schedule, style: const TextStyle(color: Colors.grey)),
            ],
          ),
          const SizedBox(height: 4),
          Text("Durée: $duration",
              style: const TextStyle(color: Colors.black54, fontSize: 13)),
          const SizedBox(height: 6),
          Container(
            padding:
                const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            decoration: BoxDecoration(
              color: Colors.grey[100],
              borderRadius: BorderRadius.circular(6),
            ),
            child: Text(
              "Prochaine prise: $next",
              style: const TextStyle(
                  color: Colors.black87,
                  fontSize: 13,
                  fontWeight: FontWeight.w500),
            ),
          ),
          if (note != null) ...[
            const SizedBox(height: 6),
            Text(note,
                style: const TextStyle(color: Colors.black54, fontSize: 13)),
          ],
        ],
      ),
    );
  }

  // --- Statistiques
  Widget _weeklyStats() {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(14),
        boxShadow: const [BoxShadow(color: Colors.black12, blurRadius: 5)],
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceAround,
        children: [
          _weeklyStatItem("Prises réussies", "2", Colors.green),
          _weeklyStatItem("Prises manquées", "1", Colors.red),
        ],
      ),
    );
  }

  // --- Section Progression
  Widget _buildProgressSection(int taken, int total, int remaining) {
    final progress = total == 0 ? 0.0 : taken / total;

    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        boxShadow: const [
          BoxShadow(color: Colors.black12, blurRadius: 6, offset: Offset(0, 3)),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              const Text(
                "Progression du jour",
                style: TextStyle(fontWeight: FontWeight.bold),
              ),
              Text(
                "$taken/$total prises",
                style: const TextStyle(color: Colors.black54, fontSize: 13),
              ),
            ],
          ),
          const SizedBox(height: 8),
          LinearProgressIndicator(
            value: progress,
            color: AppColors.primary,
            backgroundColor: Colors.grey[300],
            minHeight: 8,
          ),
          const SizedBox(height: 8),
          Text(
            "Plus que $remaining prise(s) aujourd’hui.",
            style: const TextStyle(color: Colors.black54, fontSize: 13),
          ),
        ],
      ),
    );
  }

  Widget _weeklyStatItem(String label, String value, Color color) {
    return Column(
      children: [
        Text(value,
            style: TextStyle(
                color: color, fontWeight: FontWeight.bold, fontSize: 18)),
        Text(label, style: const TextStyle(fontSize: 13)),
      ],
    );
  }
}
