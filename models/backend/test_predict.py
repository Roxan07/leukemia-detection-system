"""
Test script for the /predict endpoint
"""
import requests
import json
from pathlib import Path

# Configuration
API_URL = "http://localhost:8000/predict"
TEST_IMAGE = "C:/ALL_Capstone/datasets/bccd/test/images/BloodImage_00134_jpg.rf.f026a98ce4257048a617a01c70aac485.jpg"

def test_predict_endpoint():
    """Test the /predict endpoint with a sample blood image"""
    
    print("=" * 70)
    print("Testing /predict Endpoint")
    print("=" * 70)
    
    # Check if test image exists
    if not Path(TEST_IMAGE).exists():
        print(f"❌ Test image not found: {TEST_IMAGE}")
        print("\nPlease use a valid image path from:")
        print("  - C:/ALL_Capstone/datasets/bccd/test/images/")
        print("  - C:/ALL_Capstone/datasets/all_idb_final/test/")
        return
    
    print(f"\n[INFO] Using test image: {TEST_IMAGE}")
    print("[INFO] Sending request to API...")
    
    try:
        # Open and send image
        with open(TEST_IMAGE, 'rb') as f:
            files = {'file': f}
            response = requests.post(API_URL, files=files)
        
        # Check response
        if response.status_code == 200:
            print("\n✅ SUCCESS! API Response:")
            print("-" * 70)
            result = response.json()
            print(json.dumps(result, indent=2))
            print("-" * 70)
            
            # Display results nicely
            print("\n📊 CELL COUNTS:")
            counts = result.get('counts', {})
            print(f"  • RBC:       {counts.get('RBC', 0)}")
            print(f"  • WBC:       {counts.get('WBC', 0)}")
            print(f"  • Platelets: {counts.get('Platelets', 0)}")
            
            print("\n🏥 DIAGNOSIS:")
            diagnosis = result.get('diagnosis', 'Unknown')
            print(f"  • {diagnosis}")
            
            print("\n🖼️ ANNOTATED IMAGE:")
            image_url = result.get('annotated_image_url', '')
            print(f"  • URL: http://localhost:8000{image_url}")
            print(f"  • Local: C:/ALL_Capstone/backend{image_url.replace('/static', '/static')}")
            
            print("\n" + "=" * 70)
            print("✅ Test completed successfully!")
            print("=" * 70)
            
        else:
            print(f"\n❌ ERROR: API returned status code {response.status_code}")
            print(f"Response: {response.text}")
            
    except requests.exceptions.ConnectionError:
        print("\n❌ ERROR: Could not connect to API")
        print("\nPlease make sure the backend is running:")
        print("  cd C:\\ALL_Capstone\\backend")
        print("  ..\\venv\\Scripts\\activate")
        print("  python main.py")
        
    except Exception as e:
        print(f"\n❌ ERROR: {str(e)}")


if __name__ == "__main__":
    test_predict_endpoint()

