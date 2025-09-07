import sys
import os
import torch
import joblib
import pandas as pd

current_dir = os.path.dirname(os.path.abspath(__file__))
backend_dir = os.path.dirname(current_dir)
project_root = os.path.dirname(backend_dir)
sys.path.insert(0, project_root)

from pytorch.model_def import TabTransformer

class PredictionService:
    def __init__(self, model_path, scaler_path, mappings_path):
        self.device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')

        base_path = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
        model_path = os.path.join(base_path, model_path)
        scaler_path = os.path.join(base_path, scaler_path)
        mappings_path = os.path.join(base_path, mappings_path)

        self.scaler = joblib.load(scaler_path)
        self.cat_mappings = joblib.load(mappings_path)


        self.reverse_mappings = {}
        for col, mapping in self.cat_mappings.items():
            self.value_to_code_mappings = {v: k for k, v in mapping.items()}

        self.numerical_features = list(self.scaler.feature_names_in_)
        self.categorical_features = list(self.cat_mappings.keys())

        model_params = {
            'categories': {col: len(mapping) for col, mapping in self.cat_mappings.items()},
            'num_continuous': len(self.numerical_features),
            'dim': 32, 'depth': 4, 'heads': 8,
            'attn_dropout': 0.1, 'feed_forward_dropout': 0.1
        }

        self.model = TabTransformer(**model_params).to(self.device)
        self.model.load_state_dict(torch.load(model_path, map_location=self.device))
        self.model.eval()

    def predict(self, data: dict):
        family_size = data['sibsp'] + data['parch'] + 1
        is_alone = 1 if family_size == 1 else 0

        if data['sex'] == 'female':
            auto_title = 'Miss' if data['age'] < 18 else 'Mrs'
        else:
            auto_title = 'Master' if data['age'] < 16 else 'Mr'

        user_df = pd.DataFrame({
            'Pclass': [data['pclass']],
            'Sex': [data['sex']],
            'Age': [data['age']],
            'Fare': [data['fare']],
            'Embarked': [data['embarked']],
            'FamilySize': [family_size],
            'IsAlone': [is_alone],
            'Title': [auto_title]  
        })

        for col in self.categorical_features:
            if col in user_df.columns:
                user_df[col] = user_df[col].map(self.value_to_code_mappings[col])

        user_df[self.numerical_features] = self.scaler.transform(user_df[self.numerical_features])

        cat_data = user_df[self.categorical_features].values.astype(int)
        x_cat = torch.tensor(cat_data, dtype=torch.long).to(self.device)
        x_cont = torch.tensor(user_df[self.numerical_features].values, dtype=torch.float32).to(self.device)

        with torch.no_grad():
            output = self.model(x_cat, x_cont)
            prob = torch.sigmoid(output).item()

        prediction = "Survived" if prob > 0.5 else "Perished"
        return prediction, prob

prediction_service = PredictionService(
    model_path='pytorch/models/best_titanic_transformer_model.pth',
    scaler_path='pytorch/models/titanic_scaler.joblib',
    mappings_path='pytorch/models/categorical_mappings.joblib'
)