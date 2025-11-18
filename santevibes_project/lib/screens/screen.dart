import 'package:flutter/material.dart';
import '../widgets/header.dart';
import '../widgets/membre_card.dart';
import '../widgets/add_member.dart';  
import '../models/models_menbre.dart';
import '../models/account.dart';
import '../theme.dart';

class FamilyDashboardScreen extends StatefulWidget {
  const FamilyDashboardScreen({super.key});

  @override
  State<FamilyDashboardScreen> createState() => _FamilyDashboardScreenState();
}

class _FamilyDashboardScreenState extends State<FamilyDashboardScreen> {
  late FamilyAccount account;
  late List<FamilyMember> members;

  @override
  void initState() {
    super.initState();
    account = FamilyAccount(
      name: "Compte Admin",
      members: 4,
      totalTreatments: 7,
      alerts: 1,
    );

    members = [
      FamilyMember(
        id: '1',
        name: 'Marie Dubois',
        role: 'Mère',
        age: 68,
        photo: 'assets/images/marie.png',
        totalTreatments: 3,
        takenTreatments: 2,
        nextDoseTime: '14:00',
        adherencePercent: 40,
        hasAlerts: true,
      ),
      FamilyMember(
        id: '2',
        name: 'Jean Dubois',
        role: 'Père',
        age: 72,
        photo: 'assets/images/jean.png',
        totalTreatments: 4,
        takenTreatments: 4,
        nextDoseTime: '20:00',
        adherencePercent: 100,
      ),
      FamilyMember(
        id: '3',
        name: 'Sophie Martin',
        role: 'Fille',
        age: 28,
        photo: 'assets/images/sophie.png',
        totalTreatments: 1,
        takenTreatments: 1,
        nextDoseTime: '--',
        adherencePercent: 100,
      ),
      FamilyMember(
        id: '4',
        name: 'Lucas Martin',
        role: 'Fils',
        age: 18,
        photo: 'assets/images/lucas.png',
        totalTreatments: 3,
        takenTreatments: 2,
        nextDoseTime: '22:00',
        adherencePercent: 67,
      ),
    ];
  }


  void _openAddMember() {
    showDialog(
      context: context,
      builder: (context) => AddMemberForm(
        onSubmit: (newMember) {
          setState(() {
            members.add(newMember);
          });

          // Message de confirmation
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content:
                  Text("${newMember.name} a été ajouté avec succès !"),
              backgroundColor: Colors.green,
            ),
          );
        },
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.grey[100],

      body: SafeArea(
        child: Column(
          children: [
            // Header
            FamilyHeader(
              account: account,
              onOpenNotifications: () {},
              onOpenSettings: () {},
            ),

            // Titre + bouton Ajouter
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 4),
              child: Row(
                children: [
                  const Expanded(
                    child: Text(
                      "Membres",
                      style: TextStyle(
                          fontSize: 16, fontWeight: FontWeight.bold),
                    ),
                  ),

                  ElevatedButton.icon(
                    onPressed: _openAddMember,          
                    icon: const Icon(Icons.add, size: 18),
                    label: const Text("Ajouter"),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: Colors.black,
                      foregroundColor: Colors.white,
                      padding: const EdgeInsets.symmetric(
                          horizontal: 12, vertical: 8),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(8),
                      ),
                    ),
                  ),
                ],
              ),
            ),

            // Liste des membres
            Expanded(
              child: ListView(
                padding: const EdgeInsets.only(bottom: 16),
                children: [
                  for (var member in members) MembreCard(member: member),

                  // Bloc d'information
                  Container(
                    margin: const EdgeInsets.symmetric(
                        horizontal: 16, vertical: 12),
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: AppColors.primary.withOpacity(0.08),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(
                          color: AppColors.primary.withOpacity(0.2)),
                    ),
                    child: Row(
                      children: [
                        const Icon(Icons.monitor_heart,
                            color: AppColors.primary, size: 26),
                        const SizedBox(width: 12),
                        const Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                "Suivi en temps réel",
                                style: TextStyle(
                                  fontWeight: FontWeight.bold,
                                  fontSize: 15,
                                  color: Colors.black87,
                                ),
                              ),
                              SizedBox(height: 4),
                              Text(
                                "Cliquez sur un membre pour voir ses traitements, prises et statistiques détaillées.",
                                style: TextStyle(
                                    fontSize: 13, color: Colors.black54),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

