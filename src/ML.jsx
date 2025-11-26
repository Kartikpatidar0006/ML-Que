import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, BookOpen } from 'lucide-react';

const MLVivaQuestions = () => {
  const [expandedUnit, setExpandedUnit] = useState(null);
  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const units = [
    {
      id: 1,
      name: "Unit 1: Foundations of Machine Learning",
      hours: 12,
      questions: [
        {
          q: "What is Machine Learning?",
          a: "ML is a subset of AI where systems learn from data to make predictions without explicit programming.",
          cross: [
            {q: "How is ML different from traditional programming?", a: "Traditional programming uses explicit rules; ML learns patterns from data automatically."},
            {q: "What are the limitations of ML?", a: "Requires large data, computationally expensive, can be biased, lacks interpretability in complex models."}
          ]
        },
        {
          q: "Explain the ML workflow?",
          a: "Data Collection → Data Preprocessing → Model Training → Evaluation → Deployment → Monitoring.",
          cross: ["Why is data preprocessing important?", "What happens if we skip evaluation?"]
        },
        {
          q: "What is Supervised Learning?",
          a: "Learning from labeled data where the model learns input-output mappings (e.g., classification, regression).",
          cross: ["Give examples of supervised learning applications?", "What if labels are noisy?"]
        },
        {
          q: "What is Unsupervised Learning?",
          a: "Learning from unlabeled data to find hidden patterns (e.g., clustering, dimensionality reduction).",
          cross: ["How do you evaluate unsupervised models?", "Give real-world examples?"]
        },
        {
          q: "What is Semi-supervised Learning?",
          a: "Uses both labeled and unlabeled data, leveraging small labeled sets with large unlabeled data.",
          cross: ["When would you use semi-supervised learning?", "What are the challenges?"]
        },
        {
          q: "Difference between Structured and Unstructured data?",
          a: "Structured: organized format (tables, databases). Unstructured: no predefined format (text, images, videos).",
          cross: ["Which is easier to process?", "How do you handle unstructured data?"]
        },
        {
          q: "What is Pandas used for?",
          a: "Python library for data manipulation and analysis using DataFrames and Series.",
          cross: ["What is a DataFrame?", "Difference between Series and DataFrame?"]
        },
        {
          q: "How do you handle missing values?",
          a: "Remove rows/columns, impute with mean/median/mode, or use advanced techniques like KNN imputation.",
          cross: ["When should you remove vs impute?", "Does imputation introduce bias?"]
        },
        {
          q: "What are outliers and how to detect them?",
          a: "Extreme values that deviate from other observations. Detect using IQR, Z-score, or visualization.",
          cross: ["Should we always remove outliers?", "What if outliers are valid data points?"]
        },
        {
          q: "How do you handle duplicate data?",
          a: "Identify using .duplicated() and remove using .drop_duplicates() in Pandas.",
          cross: ["Can duplicates be valid in some cases?", "What parameters does drop_duplicates have?"]
        },
        {
          q: "What is EDA (Exploratory Data Analysis)?",
          a: "Process of analyzing datasets to summarize characteristics, discover patterns, and identify anomalies.",
          cross: ["What techniques are used in EDA?", "Why is EDA important before modeling?"]
        },
        {
          q: "Difference between Matplotlib and Seaborn?",
          a: "Matplotlib: low-level plotting library. Seaborn: high-level, built on Matplotlib with better aesthetics and statistical plots.",
          cross: ["When would you use one over the other?", "Can they be used together?"]
        },
        {
          q: "What types of plots are used for univariate analysis?",
          a: "Histograms, box plots, violin plots, and density plots.",
          cross: ["What does a box plot show?", "How do you interpret a histogram?"]
        },
        {
          q: "What is correlation and how to visualize it?",
          a: "Measure of relationship between variables. Visualized using correlation matrix heatmap or scatter plots.",
          cross: ["What does correlation coefficient range mean?", "Does correlation imply causation?"]
        },
        {
          q: "What is the difference between univariate and multivariate analysis?",
          a: "Univariate: analyzes single variable. Multivariate: analyzes multiple variables and their relationships.",
          cross: ["Which is more useful for ML?", "Give examples of multivariate techniques?"]
        }
      ]
    },
    {
      id: 2,
      name: "Unit 2: Supervised Learning - Regression & Classification",
      hours: 11,
      questions: [
        {
          q: "What is Supervised Learning?",
          a: "Model learns from labeled training data to predict outcomes on new, unseen data.",
          cross: ["What are the two main types?", "What if training data is biased?"]
        },
        {
          q: "Difference between Regression and Classification?",
          a: "Regression predicts continuous values; Classification predicts discrete categories/classes.",
          cross: ["Give examples of each?", "Can a problem be both?"]
        },
        {
          q: "What is Linear Regression?",
          a: "Statistical method to model linear relationship between dependent and independent variables using y = mx + c.",
          cross: ["What are its assumptions?", "What if relationship is non-linear?"]
        },
        {
          q: "What is Multiple Regression?",
          a: "Extension of linear regression with multiple independent variables: y = b0 + b1x1 + b2x2 + ... + bnxn.",
          cross: ["How do you handle multicollinearity?", "What is the interpretation of coefficients?"]
        },
        {
          q: "What is RMSE?",
          a: "Root Mean Square Error - measures average prediction error, sensitive to outliers. Lower is better.",
          cross: ["Why use RMSE over MSE?", "What are its units?"]
        },
        {
          q: "What is MAE?",
          a: "Mean Absolute Error - average of absolute differences between predictions and actuals. More robust to outliers.",
          cross: ["RMSE vs MAE - which to use when?", "Can MAE be zero?"]
        },
        {
          q: "What is R² (R-squared)?",
          a: "Coefficient of determination (0-1) indicating how well model explains variance in data. Higher is better.",
          cross: ["Can R² be negative?", "What does R²=0.8 mean?"]
        },
        {
          q: "What is Logistic Regression?",
          a: "Classification algorithm using sigmoid function to predict probability of binary outcomes (0 or 1).",
          cross: ["Why not use linear regression for classification?", "How to extend to multi-class?"]
        },
        {
          q: "What is k-Nearest Neighbors (k-NN)?",
          a: "Non-parametric algorithm that classifies data points based on majority class of k nearest neighbors.",
          cross: ["How to choose optimal k?", "What distance metrics can be used?"]
        },
        {
          q: "What is the curse of dimensionality in k-NN?",
          a: "As features increase, distance between points becomes less meaningful, degrading k-NN performance.",
          cross: ["How to mitigate this?", "What dimensionality reduction techniques help?"]
        },
        {
          q: "What is Accuracy?",
          a: "Ratio of correct predictions to total predictions: (TP+TN)/(TP+TN+FP+FN).",
          cross: ["When is accuracy misleading?", "What about imbalanced datasets?"]
        },
        {
          q: "What is Precision?",
          a: "Ratio of true positives to predicted positives: TP/(TP+FP). Measures exactness.",
          cross: ["When to prioritize precision?", "Precision vs Recall tradeoff?"]
        },
        {
          q: "What is Recall (Sensitivity)?",
          a: "Ratio of true positives to actual positives: TP/(TP+FN). Measures completeness.",
          cross: ["When is high recall critical?", "Example use case?"]
        },
        {
          q: "What is F1-Score?",
          a: "Harmonic mean of Precision and Recall: 2*(P*R)/(P+R). Balances both metrics.",
          cross: ["When is F1 better than accuracy?", "Can F1 be high with low accuracy?"]
        },
        {
          q: "What is a Confusion Matrix?",
          a: "Table showing TP, TN, FP, FN to evaluate classification model performance.",
          cross: ["How to interpret it?", "What metrics can be derived from it?"]
        },
        {
          q: "What is overfitting in regression?",
          a: "Model learns training data too well including noise, performing poorly on new data.",
          cross: ["How to detect overfitting?", "How to prevent it?"]
        }
      ]
    },
    {
      id: 3,
      name: "Unit 3: Unsupervised Learning",
      hours: 11,
      questions: [
        {
          q: "What is Unsupervised Learning?",
          a: "Learning from unlabeled data to discover hidden patterns, structures, or groupings.",
          cross: ["Main types of unsupervised learning?", "Why is it harder than supervised?"]
        },
        {
          q: "What is Clustering?",
          a: "Grouping similar data points together based on features without predefined labels.",
          cross: ["Applications of clustering?", "How many clusters should we choose?"]
        },
        {
          q: "What is k-Means Clustering?",
          a: "Partitioning algorithm that divides data into k clusters by minimizing within-cluster variance.",
          cross: ["How does the algorithm work?", "What are its limitations?"]
        },
        {
          q: "How to choose optimal k in k-Means?",
          a: "Use Elbow Method (plot inertia vs k) or Silhouette Score to find optimal number of clusters.",
          cross: ["What is inertia?", "What if elbow is not clear?"]
        },
        {
          q: "What is Hierarchical Clustering?",
          a: "Builds tree of clusters using agglomerative (bottom-up) or divisive (top-down) approaches.",
          cross: ["How to determine number of clusters?", "What is a dendrogram?"]
        },
        {
          q: "Difference between k-Means and Hierarchical Clustering?",
          a: "k-Means: requires k predefined, faster. Hierarchical: no k needed, produces dendrogram, slower.",
          cross: ["Which is better for large datasets?", "Which handles arbitrary shapes better?"]
        },
        {
          q: "What is Elbow Method?",
          a: "Plot of within-cluster sum of squares vs k; optimal k is at the 'elbow' where improvement slows.",
          cross: ["What if there's no clear elbow?", "What are alternatives?"]
        },
        {
          q: "What is Silhouette Score?",
          a: "Measures how similar a point is to its cluster vs other clusters (-1 to 1). Higher is better.",
          cross: ["What does negative silhouette mean?", "How to interpret 0.5 score?"]
        },
        {
          q: "What is PCA (Principal Component Analysis)?",
          a: "Dimensionality reduction technique that transforms data into principal components capturing maximum variance.",
          cross: ["Why use PCA?", "How many components to keep?"]
        },
        {
          q: "What are Principal Components?",
          a: "Orthogonal axes that capture maximum variance in data, ordered by explained variance.",
          cross: ["What does PC1 represent?", "Can PCs be interpreted easily?"]
        },
        {
          q: "When to use PCA?",
          a: "High-dimensional data, visualization (2D/3D), noise reduction, multicollinearity, speed up training.",
          cross: ["Does PCA always improve model performance?", "What information is lost?"]
        },
        {
          q: "What is explained variance in PCA?",
          a: "Proportion of dataset's variance captured by each principal component.",
          cross: ["How much variance should we keep?", "What does 95% explained variance mean?"]
        },
        {
          q: "Real-world application: Market Segmentation?",
          a: "Clustering customers based on demographics, behavior, or purchase patterns for targeted marketing.",
          cross: ["What features would you use?", "How to validate segments?"]
        },
        {
          q: "Real-world application: Customer Clustering?",
          a: "Group customers by similar characteristics to personalize services, recommendations, or pricing strategies.",
          cross: ["How is this different from segmentation?", "What business value does it provide?"]
        },
        {
          q: "What is the difference between hard and soft clustering?",
          a: "Hard: each point belongs to one cluster. Soft: points have probabilities of belonging to multiple clusters.",
          cross: ["Which algorithms do which?", "When is soft clustering useful?"]
        }
      ]
    },
    {
      id: 4,
      name: "Unit 4: Model Evaluation and Data Processing",
      hours: 11,
      questions: [
        {
          q: "What is Feature Scaling?",
          a: "Transforming features to similar scales to improve model performance and convergence speed.",
          cross: ["Why is it needed?", "Which algorithms require it?"]
        },
        {
          q: "Difference between Normalization and Standardization?",
          a: "Normalization: scales to [0,1] range. Standardization: scales to mean=0, std=1 (z-score).",
          cross: ["When to use which?", "Which is more robust to outliers?"]
        },
        {
          q: "What is One-Hot Encoding?",
          a: "Converting categorical variables into binary vectors where each category becomes a separate column.",
          cross: ["When does it cause problems?", "What is dummy variable trap?"]
        },
        {
          q: "What is Label Encoding?",
          a: "Assigning numerical labels (0,1,2...) to categorical variables.",
          cross: ["When to use over one-hot?", "What's the risk with label encoding?"]
        },
        {
          q: "What is Train-Test Split?",
          a: "Dividing dataset into training set (for learning) and test set (for evaluation) - typically 80-20 or 70-30.",
          cross: ["Why not use all data for training?", "What if test set is too small?"]
        },
        {
          q: "What is k-Fold Cross Validation?",
          a: "Splitting data into k folds, training on k-1 folds and validating on 1 fold, repeated k times.",
          cross: ["What's typical k value?", "Advantages over simple train-test split?"]
        },
        {
          q: "What is Bias-Variance Tradeoff?",
          a: "Bias: error from wrong assumptions. Variance: error from sensitivity to training data. Both should be minimized.",
          cross: ["What causes high bias?", "What causes high variance?"]
        },
        {
          q: "What is overfitting?",
          a: "Model learns training data too well including noise, failing to generalize to new data.",
          cross: ["How to detect it?", "Solutions to prevent overfitting?"]
        },
        {
          q: "What is underfitting?",
          a: "Model is too simple to capture underlying patterns, performing poorly on both training and test data.",
          cross: ["What causes underfitting?", "How to fix it?"]
        },
        {
          q: "What is Imbalanced Data?",
          a: "Dataset where one class significantly outnumbers others, causing biased model predictions.",
          cross: ["Why is it a problem?", "How to detect class imbalance?"]
        },
        {
          q: "What is SMOTE?",
          a: "Synthetic Minority Over-sampling Technique - creates synthetic samples of minority class using interpolation.",
          cross: ["How does it work exactly?", "When not to use SMOTE?"]
        },
        {
          q: "What is Undersampling?",
          a: "Reducing majority class samples to balance dataset with minority class.",
          cross: ["What information is lost?", "When is it preferred over oversampling?"]
        },
        {
          q: "What are ML Pipelines in Scikit-learn?",
          a: "Chained sequence of data transformations and model training steps for streamlined ML workflows.",
          cross: ["Benefits of using pipelines?", "How to create a pipeline?"]
        },
        {
          q: "What is Model Persistence?",
          a: "Saving trained models to disk for later use without retraining.",
          cross: ["Why save models?", "What formats are used?"]
        },
        {
          q: "What is joblib?",
          a: "Python library for efficiently serializing/deserializing large NumPy arrays and ML models.",
          cross: ["Joblib vs Pickle - which is better?", "When to use each?"]
        },
        {
          q: "What is pickle?",
          a: "Python module for serializing and deserializing Python objects including ML models.",
          cross: ["What are pickle security concerns?", "What can't be pickled?"]
        },
        {
          q: "Why use stratified k-fold for imbalanced data?",
          a: "Maintains class distribution proportions in each fold, ensuring representative splits.",
          cross: ["What happens without stratification?", "How to implement it?"]
        }
      ]
    }
  ];

  const filteredUnits = units.map(unit => ({
    ...unit,
    questions: unit.questions.filter(q => 
      q.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(unit => unit.questions.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-800">ML Viva Questions Bank</h1>
          </div>
          <p className="text-gray-600 mb-6">Complete question bank with answers and cross-questions</p>
          
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search questions or answers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-4">
          {filteredUnits.map(unit => (
            <div key={unit.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <button
                onClick={() => setExpandedUnit(expandedUnit === unit.id ? null : unit.id)}
                className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 text-blue-700 rounded-lg px-4 py-2 font-bold">
                    Unit {unit.id}
                  </div>
                  <div className="text-left">
                    <h2 className="text-lg font-semibold text-gray-800">{unit.name}</h2>
                    <p className="text-sm text-gray-500">{unit.questions.length} questions • {unit.hours} hours</p>
                  </div>
                </div>
                {expandedUnit === unit.id ? <ChevronUp /> : <ChevronDown />}
              </button>

              {expandedUnit === unit.id && (
                <div className="border-t border-gray-200 p-6 bg-gray-50">
                  <div className="space-y-4">
                    {unit.questions.map((question, idx) => (
                      <div key={idx} className="bg-white rounded-lg shadow-sm overflow-hidden">
                        <button
                          onClick={() => setExpandedQuestion(expandedQuestion === `${unit.id}-${idx}` ? null : `${unit.id}-${idx}`)}
                          className="w-full p-4 flex items-start justify-between hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-start gap-3 text-left flex-1">
                            <span className="bg-purple-100 text-purple-700 rounded-full px-3 py-1 text-sm font-semibold flex-shrink-0">
                              Q{idx + 1}
                            </span>
                            <p className="text-gray-800 font-medium">{question.q}</p>
                          </div>
                          {expandedQuestion === `${unit.id}-${idx}` ? 
                            <ChevronUp className="flex-shrink-0 ml-2" /> : 
                            <ChevronDown className="flex-shrink-0 ml-2" />
                          }
                        </button>

                        {expandedQuestion === `${unit.id}-${idx}` && (
                          <div className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 border-t border-gray-200">
                            <div className="mb-4">
                              <span className="text-sm font-semibold text-blue-700 block mb-2">Answer:</span>
                              <p className="text-gray-700 leading-relaxed">{question.a}</p>
                            </div>
                            
                            {question.cross.length > 0 && (
                              <div>
                                <span className="text-sm font-semibold text-purple-700 block mb-2">Cross Questions:</span>
                                <ul className="space-y-2">
                                  {question.cross.map((cross, crossIdx) => (
                                    <li key={crossIdx} className="flex items-start gap-2 text-gray-700">
                                      <span className="text-purple-500 flex-shrink-0">→</span>
                                      <span>{cross}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredUnits.length === 0 && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <p className="text-gray-500 text-lg">No questions found matching "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MLVivaQuestions;