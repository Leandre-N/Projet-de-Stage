import 'package:flutter/material.dart';
import '../models/models_menbre.dart';
import '../theme.dart';

class AddMemberForm extends StatefulWidget {
  final Function(FamilyMember) onSubmit;

  const AddMemberForm({super.key, required this.onSubmit});

  @override
  State<AddMemberForm> createState() => _AddMemberFormState();
}

class _AddMemberFormState extends State<AddMemberForm> {
  final _formKey = GlobalKey<FormState>();

  final nameController = TextEditingController();
  final ageController = TextEditingController();

  String? selectedGender;
  String? selectedRelation;

  final List<String> genders = ["Homme", "Femme"];
  final List<String> relations = [
    "Père",
    "Mère",
    "Fils",
    "Fille",
    "Frère",
    "Sœur",
    "Autre"
  ];

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      backgroundColor: Colors.white,
      contentPadding: const EdgeInsets.fromLTRB(24, 20, 24, 10),
      titlePadding: const EdgeInsets.fromLTRB(24, 20, 24, 0),

      title: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: AppColors.primary.withOpacity(0.1),
              shape: BoxShape.circle,
            ),
            child: const Icon(Icons.person_add, color: AppColors.primary),
          ),
          const SizedBox(width: 12),
          const Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text("Nouveau membre",
                  style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              SizedBox(height: 2),
              Text(
                "Ajoutez un membre de la famille",
                style: TextStyle(fontSize: 13, color: Colors.black54),
              ),
            ],
          ),
        ],
      ),

      content: Form(
        key: _formKey,
        child: SizedBox(
          width: 350,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              // --- Nom complet
              TextFormField(
                controller: nameController,
                decoration: const InputDecoration(
                  labelText: "Nom complet *",
                  hintText: "Ex: Marie Dubois",
                  prefixIcon: Icon(Icons.person_outline),
                ),
                validator: (v) =>
                    v == null || v.isEmpty ? "Entrez un nom" : null,
              ),
              const SizedBox(height: 12),

              // --- Age
              TextFormField(
                controller: ageController,
                decoration: const InputDecoration(
                  labelText: "Âge *",
                  hintText: "Ex: 28",
                  prefixIcon: Icon(Icons.calendar_today_outlined),
                ),
                keyboardType: TextInputType.number,
                validator: (v) =>
                    v == null || v.isEmpty ? "Entrez un âge" : null,
              ),
              const SizedBox(height: 12),

              // --- Sexe
              DropdownButtonFormField<String>(
                decoration: const InputDecoration(
                  labelText: "Sexe *",
                  prefixIcon: Icon(Icons.male_outlined),
                ),
                value: selectedGender,
                items: genders
                    .map((g) =>
                        DropdownMenuItem(value: g, child: Text(g)))
                    .toList(),
                onChanged: (v) => setState(() => selectedGender = v),
                validator: (v) =>
                    v == null ? "Sélectionnez un sexe" : null,
              ),
              const SizedBox(height: 12),

              // --- Lien de parenté
              DropdownButtonFormField<String>(
                decoration: const InputDecoration(
                  labelText: "Lien de parenté *",
                  prefixIcon: Icon(Icons.favorite_border),
                ),
                value: selectedRelation,
                items: relations
                    .map((r) =>
                        DropdownMenuItem(value: r, child: Text(r)))
                    .toList(),
                onChanged: (v) => setState(() => selectedRelation = v),
                validator: (v) =>
                    v == null ? "Sélectionnez un lien" : null,
              ),
            ],
          ),
        ),
      ),

      actionsPadding: const EdgeInsets.fromLTRB(24, 0, 24, 16),
      actions: [
        TextButton(
          onPressed: () => Navigator.pop(context),
          child: const Text("Annuler"),
        ),

        // --- Bouton Ajouter (vert)
        ElevatedButton.icon(
          icon: const Icon(Icons.person_add_alt_1, size: 18),
          label: const Text("Ajouter"),
          style: ElevatedButton.styleFrom(
            backgroundColor: AppColors.primary,
            foregroundColor: Colors.white,
            padding:
                const EdgeInsets.symmetric(horizontal: 22, vertical: 12),
            shape:
                RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
          ),
          onPressed: () {
            if (_formKey.currentState!.validate()) {
              final newMember = FamilyMember(
                id: DateTime.now().millisecondsSinceEpoch.toString(),
                name: nameController.text,
                role: selectedRelation!,
                age: int.parse(ageController.text),
                totalTreatments: 0,
                takenTreatments: 0,
                nextDoseTime: "--",
                adherencePercent: 0,
                photo: "assets/images/avatar N.png",
              );

              widget.onSubmit(newMember);
              Navigator.pop(context);
            }
          },
        ),
      ],
    );
  }
}
