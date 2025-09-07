import torch.nn as nn
import torch

class TabTransformer(nn.Module):
    def __init__(self, categories, num_continuous, dim, depth, heads, attn_dropout, feed_forward_dropout):
        super().__init__()
        self.embeds = nn.ModuleList([nn.Embedding(num_categories, dim) for _, num_categories in categories.items()])
        encoder_layer = nn.TransformerEncoderLayer(
            d_model=dim, 
            nhead=heads, 
            dropout=feed_forward_dropout,
            dim_feedforward=dim * 4,
            activation='gelu',
            batch_first=True
        )
        self.transformer = nn.TransformerEncoder(encoder_layer, num_layers=depth)
        self.mlp = nn.Sequential(
            nn.Linear(len(categories) * dim + num_continuous, 256),
            nn.ReLU(),
            nn.Dropout(0.4),
            nn.Linear(256, 128),
            nn.ReLU(),
            nn.Dropout(0.4),
            nn.Linear(128, 1)
        )

    def forward(self, x_cat, x_cont):
        cat_embeds = [embed_layer(x_cat[:, i]) for i, embed_layer in enumerate(self.embeds)]
        x = torch.stack(cat_embeds, 1)
        x = self.transformer(x)
        x = torch.cat((x.flatten(1), x_cont), 1)
        return self.mlp(x)